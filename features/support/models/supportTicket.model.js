const mongoose = require('mongoose');

const supportMessageSchema = new mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    senderRole: { type: String, enum: ['student', 'admin'], required: true },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    createdAt: { type: Date, default: Date.now }
}, { _id: false });

const supportTicketSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    contactEmail: { type: String, trim: true, lowercase: true, default: '' },
    subject: { type: String, required: true, trim: true, minlength: 3, maxlength: 100 },
    category: { type: String, enum: ['technical', 'account', 'wallet', 'course', 'other'], required: true },
    status: { type: String, enum: ['open', 'in_progress', 'resolved'], default: 'open', required: true },
    messages: { type: [supportMessageSchema], default: [] },
    lastMessage: { type: String, default: '', maxlength: 200 },
    lastActivityAt: { type: Date, default: Date.now }
}, { timestamps: true });

supportTicketSchema.index({ studentId: 1, lastActivityAt: -1 });
supportTicketSchema.index({ status: 1, lastActivityAt: -1 });

module.exports = mongoose.model('SupportTicket', supportTicketSchema);
