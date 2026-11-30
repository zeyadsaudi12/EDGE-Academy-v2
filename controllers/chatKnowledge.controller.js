const mongoose = require('mongoose');
const ChatKnowledge = require('../models/chatKnowledge.model');
const { invalidateKnowledgeCache } = require('../services/chatKnowledge.service');

function cleanPayload(body = {}) {
    return {
        title: typeof body.title === 'string' ? body.title.trim().slice(0, 120) : '',
        question: typeof body.question === 'string' ? body.question.trim().slice(0, 500) : '',
        keywords: typeof body.keywords === 'string' ? body.keywords.trim().slice(0, 500) : '',
        answer: typeof body.answer === 'string' ? body.answer.trim().slice(0, 4000) : '',
        active: body.active !== false
    };
}

function validatePayload(payload, res) {
    if (!payload.title || !payload.answer) {
        res.status(400).json({ success: false, message: 'العنوان والإجابة مطلوبان.' });
        return false;
    }
    return true;
}

exports.list = async (_req, res) => {
    try {
        const entries = await ChatKnowledge.find().sort({ updatedAt: -1 }).limit(500).lean();
        return res.json({ success: true, entries });
    } catch (error) {
        console.error('[Chat knowledge] list failed:', error.name);
        return res.status(500).json({ success: false, message: 'تعذر تحميل معلومات البوت.' });
    }
};

exports.create = async (req, res) => {
    const payload = cleanPayload(req.body);
    if (!validatePayload(payload, res)) return;
    try {
        const entry = await ChatKnowledge.create(payload);
        invalidateKnowledgeCache();
        return res.status(201).json({ success: true, entry });
    } catch (error) {
        console.error('[Chat knowledge] create failed:', error.name);
        return res.status(500).json({ success: false, message: 'تعذر حفظ المعلومة.' });
    }
};

exports.update = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ success: false, message: 'معرّف المعلومة غير صالح.' });
    }
    const payload = cleanPayload(req.body);
    if (!validatePayload(payload, res)) return;
    try {
        const entry = await ChatKnowledge.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
        if (!entry) return res.status(404).json({ success: false, message: 'المعلومة غير موجودة.' });
        invalidateKnowledgeCache();
        return res.json({ success: true, entry });
    } catch (error) {
        console.error('[Chat knowledge] update failed:', error.name);
        return res.status(500).json({ success: false, message: 'تعذر تعديل المعلومة.' });
    }
};

exports.remove = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ success: false, message: 'معرّف المعلومة غير صالح.' });
    }
    try {
        const entry = await ChatKnowledge.findByIdAndDelete(req.params.id);
        if (!entry) return res.status(404).json({ success: false, message: 'المعلومة غير موجودة.' });
        invalidateKnowledgeCache();
        return res.json({ success: true });
    } catch (error) {
        console.error('[Chat knowledge] delete failed:', error.name);
        return res.status(500).json({ success: false, message: 'تعذر حذف المعلومة.' });
    }
};
