import express from "express";
import {
  signup,
  signin,
  getMe,
  changePassword,
  resetPassword
} from "../controllers/auth.controller.js";
import { sendOTP } from "../controllers/otp.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/send-otp", sendOTP);
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/reset-password", resetPassword);
router.get("/me", protect, getMe);
router.post("/change-password", protect, changePassword);

export default router;
