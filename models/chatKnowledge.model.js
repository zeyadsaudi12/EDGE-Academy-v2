const mongoose = require('mongoose');

const chatKnowledgeSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true, maxlength: 120 },
    question: { type: String, default: '', trim: true, maxlength: 500 },
    keywords: { type: String, default: '', trim: true, maxlength: 500 },
    answer: { type: String, required: true, trim: true, maxlength: 4000 },
    active: { type: Boolean, default: true }
}, { timestamps: true });

chatKnowledgeSchema.index({ active: 1, updatedAt: -1 });

module.exports = mongoose.model('ChatKnowledge', chatKnowledgeSchema);
