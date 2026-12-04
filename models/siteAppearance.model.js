const mongoose = require('mongoose');

const siteAppearanceSchema = new mongoose.Schema({
    _id: { type: String, default: 'global' },
    primaryColor: { type: String, default: '#1A6BDB' },
    accentColor: { type: String, default: '#00B894' },
    backgroundColor: { type: String, default: '#F0F4FF' },
    surfaceColor: { type: String, default: '#FFFFFF' },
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
    buttonStyle: { type: String, enum: ['solid', 'gradient', 'outline'], default: 'solid' }
}, { timestamps: true });

module.exports = mongoose.model('SiteAppearance', siteAppearanceSchema);
