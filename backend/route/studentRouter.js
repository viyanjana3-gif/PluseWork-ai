
import express from "express";

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    getProfile
} from "../controller/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Register Student
router.post("/register", registerStudent);

// Login Student
router.post("/login", loginStudent);

// Get Student Profile
router.get("/profile", authMiddleware, getProfile);

// Get All Students
router.get("/", authMiddleware, roleMiddleware("admin", "student"), getStudents);

// Add Student
router.post("/", authMiddleware, roleMiddleware("admin"), addStudent);

// Get Single Student
router.get("/:id", authMiddleware, getStudent);

// Update Student
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateStudent);

// Delete Student
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteStudent);

export default router;
