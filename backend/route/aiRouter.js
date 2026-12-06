import express from "express";
import { askGemini } from "../controller/aiContoller.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();
router.post(
    "/ask",
    askGemini,
    aiRateLimiter
);

export default router;