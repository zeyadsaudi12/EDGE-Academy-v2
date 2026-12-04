const mongoose = require('mongoose');

const siteAppearanceSchema = new mongoose.Schema({
    _id: { type: String, default: 'global' },
    primaryColor: { type: String, default: '#1A6BDB' },
    accentColor: { type: String, default: '#00B894' },
    backgroundColor: { type: String, default: '#F0F4FF' },
    surfaceColor: { type: String, default: '#FFFFFF' },
    cardBackgroundColor: { type: String, default: '#FFFFFF' },
    cardBorderColor: { type: String, default: '#DDE7F7' },
    cardBackgroundColorDark: { type: String, default: '#152038' },
    cardBorderColorDark: { type: String, default: '#2A4070' },
    textColor: { type: String, default: '#1A2744' },
    buttonTextColor: { type: String, default: '#FFFFFF' },
    fontFamily: { type: String, enum: ['Tajawal', 'Cairo', 'Arial', 'Custom'], default: 'Tajawal' },
    customFontName: { type: String, default: '', maxlength: 120 },
    customFontFormat: { type: String, enum: ['', 'woff2', 'woff', 'ttf', 'otf'], default: '' },
    customFontVersion: { type: Number, default: null },
    customFontUrl: { type: String, default: '' },
    customFontPublicId: { type: String, default: '' },
    fontSize: { type: Number, min: 14, max: 20, default: 16 },
    buttonRadius: { type: Number, min: 0, max: 28, default: 14 },
    cardRadius: { type: Number, min: 0, max: 36, default: 20 },
    buttonStyle: { type: String, enum: ['solid', 'gradient', 'outline'], default: 'solid' },
    cardStyle: { type: String, enum: ['elevated', 'flat', 'outlined', 'glass'], default: 'elevated' },
    courseCardStyle: { type: String, enum: ['elevated', 'flat', 'outlined', 'glass'], default: 'elevated' },
    teacherCardStyle: { type: String, enum: ['elevated', 'flat', 'outlined', 'glass'], default: 'elevated' },
    courseImageRatio: { type: String, enum: ['16:9', '4:3', '1:1'], default: '16:9' },
    teacherImageStyle: { type: String, enum: ['banner', 'circle'], default: 'banner' },
    teacherImageFit: { type: String, enum: ['cover', 'contain'], default: 'contain' },
    teacherImageHeight: { type: Number, min: 160, max: 320, default: 220 }
}, { timestamps: true });

module.exports = mongoose.model('SiteAppearance', siteAppearanceSchema);
