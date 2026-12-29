const mongoose = require('mongoose');

const walletDepositSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    method: { type: String, enum: ['wallet', 'instapay'], required: true },
    amount: { type: Number, required: true, min: 0.01 },
    senderPhone: { type: String, required: true, maxlength: 20 },
    proof: { type: Buffer, required: true, select: false },
    proofMimeType: { type: String, enum: ['image/jpeg', 'image/png', 'image/webp'], required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    adminNote: { type: String, default: '', maxlength: 500 },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    reviewedAt: { type: Date, default: null },
    transactionId: { type: mongoose.Schema.Types.ObjectId, ref: 'WalletTransaction', default: null }
}, { timestamps: true });

walletDepositSchema.index({ userId: 1, createdAt: -1 });
walletDepositSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('WalletDeposit', walletDepositSchema);
