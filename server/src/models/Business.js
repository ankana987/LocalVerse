const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    contact: { type: String, trim: true },
    area: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    ownerId: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Business', businessSchema);
