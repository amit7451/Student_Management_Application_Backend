const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
      index: true
    },
    age: {
      type: Number,
      min: [15, "Age must be at least 15"]
    },
    enrollmentYear: {
      type: Number,
      min: [2000, "Enrollment year must be 2000 or later"],
      max: [2100, "Enrollment year cannot exceed 2100"]
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Student", studentSchema);
