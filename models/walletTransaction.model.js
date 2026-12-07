const mongoose = require('mongoose');

const walletTransactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['deposit', 'course_purchase', 'game_points_conversion', 'admin_adjustment'], required: true },
    direction: { type: String, enum: ['credit', 'debit'], required: true },
    amount: { type: Number, required: true, min: 0.01 },
    balanceAfter: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, maxlength: 250 },
    depositRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'WalletDeposit', unique: true, sparse: true },
    performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    referenceId: { type: String, default: '' }
}, { timestamps: true });

walletTransactionSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('WalletTransaction', walletTransactionSchema);
