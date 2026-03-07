const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  website: String,
  description: String,
  logo: String, // URL or path to logo
  location: String,
  industry: String,
  contactPerson: {
    name: String,
    email: String,
    phone: String,
    designation: String,
  },
  hiringHistory: [
    {
      year: Number,
      positions: [String],
      numberOfStudentsPlaced: Number,
      averagePackage: Number,
    },
  ],
  socialMedia: {
    linkedin: String,
    twitter: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Company", companySchema);
