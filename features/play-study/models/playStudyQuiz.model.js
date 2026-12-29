const mongoose = require('mongoose');

const playStudyQuestionSchema = new mongoose.Schema({
    text: { type: String, required: true, trim: true },
    options: { type: [String], required: true },
    correctAnswer: { type: String, required: true }
}, { _id: false });

const playStudyQuizSchema = new mongoose.Schema({
    videoId: { type: String, required: true, unique: true, index: true },
    questions: {
        type: [playStudyQuestionSchema],
        validate: value => Array.isArray(value) && value.length > 0 && value.length <= 100
    },
    sourceFileName: { type: String, default: '' },
    answerFileName: { type: String, default: '' },
    uploadedBy: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('PlayStudyQuiz', playStudyQuizSchema);
