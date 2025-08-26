// models/Company.js
const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: { type: String },
  location: { type: String },
  size: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
