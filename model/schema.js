const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  university: {
    type: String,
    required: true
  },

  schoolName: {
    type: String,
    required: true
  },

  courseName: {
    type: String,
    required: true
  },

  duration: {
    type: String,
    required: true
  },

  eligibilityText: {
    type: String,
    required: true
  },

  allowedStreams: {
    type: [String], // ["PCM", "PCB", "Any"]
    required: true
  },

  feePerYear: {
    type: String
  },

  futureScope: {
    type: [String], // career outcomes
    default: []
  },

  topRecruiters: {
    type: [String], // companies / orgs
    default: []
  }
});

const Course = mongoose.model("Course", courseSchema);
module.exports = Course;
