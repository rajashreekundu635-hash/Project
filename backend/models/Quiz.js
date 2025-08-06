const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: Number, 
});

module.exports = mongoose.model("Quiz", quizSchema);
