import express from "express";
import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent
} from "../controller/studentController.js";

// import validateSchema from "../middleware/validateSchema.js";
// import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getProfile } from "../controller/studentController.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
const router = express.Router();

// router.get("/", getStudents);
// //router.post("/",authMiddleware,roleMiddleware("admin"),addStudent)
// //router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);
// //router.post("/", upload.single("file"), validateSchema, addStudent);
// router.post("/login",loginStudent);
// //router.get("/profile",authMiddleware,getProfile);



// router.post("/register", registerStudent);


// // router.post("/upload", upload.single("file"), (req, res) => {
// //     if (!req.file) {
// //         return res.status(400).json({ message: "No file uploaded" });
// //     }

// //     return res.status(200).json({
// //         message: "File uploaded successfully",
// //         file: req.file
// //     });

// // });
// //router.get("/:id", getStudent);

// // router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudent)
// // router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudent);

router.post("/",addStudent);
router.get("/",getStudents);
router.put("/:id",updateStudent);
router.delete("/:id",deleteStudent);
router.get("/:id",getStudent);

export default router;