import express from "express";
import { sendInvite, acceptInvite } from "../controllers/inviteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/send", protect, sendInvite);
router.post("/accept", protect, acceptInvite);

export default router;
