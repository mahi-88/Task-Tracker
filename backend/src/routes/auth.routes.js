import express from "express";
import { signup, login } from "../controllers/auth.controller.js";
import { forgotPasswordHandler, verifyOtpAndResetHandler } from "../controllers/auth.reset.controller.js";


const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPasswordHandler);     // sends OTP to email
router.post("/reset-password", verifyOtpAndResetHandler);  
export default router;
