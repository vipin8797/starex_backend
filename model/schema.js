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
    type: String // keep string, fees are ranges
  }
});

const Course = mongoose.model("Course", courseSchema);
module.exports = Course;
