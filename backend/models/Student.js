const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  branch: String,
  company: String,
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
  placementJourney: [
    {
      company: String,
      status: String, // e.g., 'Interviewing', 'Offered', 'Rejected'
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Student", studentSchema);
