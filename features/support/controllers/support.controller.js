const mongoose = require('mongoose');
const SupportTicket = require('../models/supportTicket.model');
const { validateTicketCreation, validateSupportMessage } = require('../../../utils/supportValidation');
const { sendSupportReplyEmail } = require('../../../services/email.service');

const TICKET_STATUSES = new Set(['open', 'in_progress', 'resolved']);

function validTicketId(id) {
    return mongoose.Types.ObjectId.isValid(String(id || ''));
}

function serializeTicket(ticket, includeMessages = false) {
    const student = ticket.studentId && typeof ticket.studentId === 'object' && ticket.studentId.firstName !== undefined
        ? ticket.studentId
        : null;
    return {
        id: String(ticket._id),
        subject: ticket.subject,
        category: ticket.category,
        contactEmail: ticket.contactEmail || student?.email || '',
        status: ticket.status,
        createdAt: ticket.createdAt,
        lastActivityAt: ticket.lastActivityAt,
        lastMessage: ticket.lastMessage || '',
        ...(student ? {
            student: {
                id: String(student._id),
                name: `${student.firstName || ''} ${student.lastName || ''}`.trim(),
                phone: student.phone || '',
                username: student.username || ''
            }
        } : {}),
        ...(includeMessages ? {
            messages: (ticket.messages || []).slice(-100).map(item => ({
                senderRole: item.senderRole,
                message: item.message,
                createdAt: item.createdAt
            }))
        } : {})
    };
}

function appendMessage(ticket, sender, message) {
    const createdAt = new Date();
    ticket.messages.push({
        senderId: sender._id,
        senderRole: sender.role,
        message,
        createdAt
    });
    ticket.lastMessage = message.slice(0, 200);
    ticket.lastActivityAt = createdAt;
}

exports.listMine = async (req, res, next) => {
    try {
        const tickets = await SupportTicket.find({ studentId: req.user._id })
            .sort({ lastActivityAt: -1 })
            .limit(100)
            .select('subject category status createdAt lastActivityAt lastMessage')
            .lean();
        res.json({ success: true, tickets: tickets.map(ticket => serializeTicket(ticket)) });
    } catch (err) {
        next(err);
    }
};

exports.createMine = async (req, res, next) => {
    try {
        const validation = validateTicketCreation(req.body);
        if (!validation.valid) return res.status(400).json({ success: false, message: validation.message });

        const { subject, category, message, contactEmail } = validation.data;
        const ticket = new SupportTicket({
            studentId: req.user._id,
            contactEmail: contactEmail || String(req.user.email || '').trim().toLowerCase(),
            subject,
            category,
            status: 'open',
            lastMessage: message.slice(0, 200),
            lastActivityAt: new Date(),
            messages: [{
                senderId: req.user._id,
                senderRole: 'student',
                message
            }]
        });
        await ticket.save();
        res.status(201).json({ success: true, ticket: serializeTicket(ticket, true) });
    } catch (err) {
        next(err);
    }
};

exports.getMine = async (req, res, next) => {
    try {
        if (!validTicketId(req.params.id)) return res.status(400).json({ success: false, message: 'رقم الطلب غير صحيح.' });
        const ticket = await SupportTicket.findOne({ _id: req.params.id, studentId: req.user._id }).lean();
        if (!ticket) return res.status(404).json({ success: false, message: 'طلب الدعم غير موجود.' });
        res.json({ success: true, ticket: serializeTicket(ticket, true) });
    } catch (err) {
        next(err);
    }
};

exports.replyMine = async (req, res, next) => {
    try {
        if (!validTicketId(req.params.id)) return res.status(400).json({ success: false, message: 'رقم الطلب غير صحيح.' });
        const validation = validateSupportMessage(req.body?.message);
        if (!validation.valid) return res.status(400).json({ success: false, message: validation.message });

        const ticket = await SupportTicket.findOne({ _id: req.params.id, studentId: req.user._id });
        if (!ticket) return res.status(404).json({ success: false, message: 'طلب الدعم غير موجود.' });

        appendMessage(ticket, req.user, validation.data.message);
        if (ticket.status === 'resolved') ticket.status = 'open';
        await ticket.save();
        res.json({ success: true, ticket: serializeTicket(ticket, true) });
    } catch (err) {
        next(err);
    }
};

exports.listAdmin = async (req, res, next) => {
    try {
        const status = String(req.query.status || 'all');
        if (status !== 'all' && !TICKET_STATUSES.has(status)) {
            return res.status(400).json({ success: false, message: 'فلتر حالة الطلب غير صحيح.' });
        }
        const filter = status === 'all' ? {} : { status };
        const tickets = await SupportTicket.find(filter)
            .sort({ lastActivityAt: -1 })
            .limit(200)
            .select('studentId contactEmail subject category status createdAt lastActivityAt lastMessage')
            .populate('studentId', 'firstName lastName phone username email')
            .lean();
        res.json({ success: true, tickets: tickets.map(ticket => serializeTicket(ticket)) });
    } catch (err) {
        next(err);
    }
};

exports.getAdmin = async (req, res, next) => {
    try {
        if (!validTicketId(req.params.id)) return res.status(400).json({ success: false, message: 'رقم الطلب غير صحيح.' });
        const ticket = await SupportTicket.findById(req.params.id)
            .populate('studentId', 'firstName lastName phone username email')
            .lean();
        if (!ticket) return res.status(404).json({ success: false, message: 'طلب الدعم غير موجود.' });
        res.json({ success: true, ticket: serializeTicket(ticket, true) });
    } catch (err) {
        next(err);
    }
};

exports.replyAdmin = async (req, res, next) => {
    try {
        if (!validTicketId(req.params.id)) return res.status(400).json({ success: false, message: 'رقم الطلب غير صحيح.' });
        const validation = validateSupportMessage(req.body?.message);
        if (!validation.valid) return res.status(400).json({ success: false, message: validation.message });

        const ticket = await SupportTicket.findById(req.params.id).populate('studentId', 'firstName lastName phone username email');
        if (!ticket) return res.status(404).json({ success: false, message: 'طلب الدعم غير موجود.' });

        const isFirstAdminReply = !(ticket.messages || []).some(item => item.senderRole === 'admin');
        appendMessage(ticket, req.user, validation.data.message);
        ticket.status = 'in_progress';
        await ticket.save();

        const recipientEmail = ticket.contactEmail || ticket.studentId?.email || '';
        const studentName = ticket.studentId
            ? `${ticket.studentId.firstName || ''} ${ticket.studentId.lastName || ''}`.trim()
            : '';
        const emailResult = isFirstAdminReply && recipientEmail
            ? await sendSupportReplyEmail({
                to: recipientEmail,
                studentName,
                ticketSubject: ticket.subject,
                replyMessage: validation.data.message,
                ticketId: String(ticket._id)
            })
            : { sent: false, reason: isFirstAdminReply ? 'missing_email' : 'already_notified' };

        res.json({
            success: true,
            ticket: serializeTicket(ticket, true),
            emailNotified: Boolean(emailResult?.sent),
            emailReason: emailResult?.reason || ''
        });
    } catch (err) {
        next(err);
    }
};

exports.updateStatus = async (req, res, next) => {
    try {
        if (!validTicketId(req.params.id)) return res.status(400).json({ success: false, message: 'رقم الطلب غير صحيح.' });
        const status = String(req.body?.status || '');
        if (!TICKET_STATUSES.has(status)) {
            return res.status(400).json({ success: false, message: 'اختر حالة صحيحة للطلب.' });
        }
        const ticket = await SupportTicket.findByIdAndUpdate(
            req.params.id,
            { $set: { status, lastActivityAt: new Date() } },
            { returnDocument: 'after', runValidators: true }
        ).populate('studentId', 'firstName lastName phone username email');
        if (!ticket) return res.status(404).json({ success: false, message: 'طلب الدعم غير موجود.' });
        res.json({ success: true, ticket: serializeTicket(ticket, true) });
    } catch (err) {
        next(err);
    }
};
