const express = require("express");
const router = express.Router();
const courses = require("../data/courses.json");

// GET all courses
router.get("/", (req, res) => {
  res.json(courses);
});

// GET course by ID
router.get("/:id", (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
});

module.exports = router;
