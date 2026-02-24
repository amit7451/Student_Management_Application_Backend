const express = require("express");
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudentsByCourse
} = require("../controllers/studentController");

const router = express.Router();

router.post("/", createStudent);
router.get("/", getAllStudents);
router.get("/search", searchStudentsByCourse);
router.get("/:id", getStudentById);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
