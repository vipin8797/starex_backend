const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  streamAllowed: {
    type: [String], // ["PCM", "PCB", "Commerce", "Arts"]
    required: true
  },

  minMarks: {
    type: Number,
    required: true
  },

  entranceExams: {
    type: [String] // ["JEE", "CUET", "NEET"]
  },

  interests: {
    type: [String] // ["Tech", "Medical", "Finance"]
  },

  careerPaths: {
    type: [String] // ["Software Engineer", "Researcher"]
  },

  difficultyLevel: {
    type: String,
    enum: ["Low", "Medium", "High"]
  },

  description: String
});


const Course = mongoose.model("Course", courseSchema);
module.exports = Course;
