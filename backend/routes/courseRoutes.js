const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
    getAllCourses,
    getCourseById,
    addCourse,
    updateCourse,
    deleteCourse,
    searchCourses
} = require("../controllers/courseController");


// ===============================
// GET ALL COURSES
// ===============================
router.get(
    "/",
    verifyToken,
    getAllCourses
);


// ===============================
// SEARCH COURSES
// ===============================
router.get(
    "/search",
    verifyToken,
    searchCourses
);


// ===============================
// GET SINGLE COURSE
// ===============================
router.get(
    "/:id",
    verifyToken,
    getCourseById
);


// ===============================
// ADD COURSE
// ===============================
router.post(
    "/",
    verifyToken,
    addCourse
);


// ===============================
// UPDATE COURSE
// ===============================
router.put(
    "/:id",
    verifyToken,
    updateCourse
);


// ===============================
// DELETE COURSE
// ===============================
router.delete(
    "/:id",
    verifyToken,
    deleteCourse
);


module.exports = router;