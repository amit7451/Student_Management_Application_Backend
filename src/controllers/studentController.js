const mongoose = require("mongoose");
const Student = require("../models/Student");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

const getAllStudents = async (_req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    next(error);
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400);
      throw new Error("Invalid student ID");
    }

    const student = await Student.findById(id);

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    res.status(200).json(student);
  } catch (error) {
    next(error);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400);
      throw new Error("Invalid student ID");
    }

    const student = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    res.status(200).json(student);
  } catch (error) {
    next(error);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400);
      throw new Error("Invalid student ID");
    }

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    next(error);
  }
};

const searchStudentsByCourse = async (req, res, next) => {
  try {
    const { course } = req.query;

    if (!course || !course.trim()) {
      res.status(400);
      throw new Error("Course query parameter is required");
    }

    const students = await Student.find({
      course: { $regex: course.trim(), $options: "i" }
    }).sort({ createdAt: -1 });

    res.status(200).json(students);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudentsByCourse
};
