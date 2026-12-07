const mongoose = require('mongoose');

const groupBuySchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true, index: true },
  createdByUserId: { type: mongoose.Schema.Types.ObjectId, required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId }],
  targetQuantity: { type: Number, required: true, min: 1 }, // participants needed
  currentQuantity: { type: Number, default: 0 },            // participants.length
  deadline: { type: Date, required: true },
  status: { type: String, enum: ['ACTIVE', 'COMPLETED', 'EXPIRED', 'CANCELLED'], default: 'ACTIVE', index: true },
  offerDetails: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('GroupBuy', groupBuySchema);
