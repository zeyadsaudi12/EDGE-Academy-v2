const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, default: "" },
    // A null price is open; requiresCode controls access for zero-priced courses.
    price: { type: Number, default: null, min: 0 },
    requiresCode: { type: Boolean },
    imagePath: { type: String, default: "" },
    grades: { type: [String], default: [] },
    // Content audience is distinct from the provider who uploaded it.
    // University content is targeted by institution; the legacy faculty/year/
    // major fields remain readable for existing records but are no longer used.
    audienceType: { type: String, enum: ['school', 'university', 'professional'], default: 'school' },
    university: { type: String, default: '' },
    faculty: { type: String, default: '' },
    academicYear: { type: String, default: '' },
    major: { type: String, default: '' },
    organization: { type: String, default: '' },
    specialty: { type: String, default: '' },
    providerType: { type: String, enum: ['teacher', 'professor', 'company'], default: 'teacher' },
    teacherId: { type: String, default: null },
    hidden: { type: Boolean, default: false }
}, { timestamps: true });

// Supports the public catalogue order/filter without scanning all courses.
courseSchema.index({ hidden: 1, createdAt: -1 });

module.exports = mongoose.model('Course', courseSchema);
