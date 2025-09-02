import express from "express";
import { protect, adminOnly } from "../middleware/auth.js";
import { getSummary } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/summary", protect, adminOnly, getSummary);

export default router;
