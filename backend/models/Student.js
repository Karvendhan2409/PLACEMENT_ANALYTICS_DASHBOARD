const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  branch: String,
  company: {
    type: String,
    trim: true,
  },
  package: Number,
  year: Number,
  placed: {
    type: Boolean,
    default: false,
  },
  companiesAttended: [String],
  image: String, // URL or base64 image data
  resume: String, // URL or path to the resume file
  interviewExperiencePdf: String, // URL or path to the interview experience PDF file
  gpa: Number,
  tenthMarks: Number,
  twelfthMarks: Number,
  skills: [String],
  projects: [String],
  placementJourney: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Student", studentSchema);
