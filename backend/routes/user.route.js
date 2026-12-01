import express from "express";
import { registerUser, loginUser, forgotPassword, verifyResetOTP, resetPassword } from "../controllers/users.controllers.js";

const router = express.Router();

router.post("/login", loginUser);
router.post("/register", registerUser);

// Forgot password routes
router.post("/forgot-password", forgotPassword);
router.post("/verify-reset-otp", verifyResetOTP);
router.post("/reset-password", resetPassword);



export default router;