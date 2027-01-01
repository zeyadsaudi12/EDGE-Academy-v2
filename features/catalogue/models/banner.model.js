const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    imagePath: { type: String, required: true },
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    badge: { type: String, default: '' },
    teacherId: { type: String, default: '' },
    teacherName: { type: String, default: '' },
    teacherSubject: { type: String, default: '' },
    grade: { type: String, default: '' },
    grades: { type: [String], default: [] },
    ctaText: { type: String, default: '' },
    link: { type: String, default: '' },
    order: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

bannerSchema.index({ order: 1, createdAt: 1 });

module.exports = mongoose.model('Banner', bannerSchema);
