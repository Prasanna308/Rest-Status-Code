// studentModel.js
const mongoose = require("mongoose");

// Define schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  branch: { type: String, required: true },
  rollNo: { type: String, unique: true }
});

// Create model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
