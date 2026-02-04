import prisma from "../prismaClientNew.js";
import { createPasswordResetForUser, verifyOtpForUser, markResetUsed, setNewPassword } from "../services/authReset.service.js";
import { sendMail } from "../utils/mail.js";

export const forgotPasswordHandler = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // security: don't reveal whether user exists
      return res.json({ message: "If an account exists, an email has been sent." });
    }

    const { otp } = await createPasswordResetForUser(user.id);

    // send email
    const html = `
      <p>Hi ${user.name || ""},</p>
      <p>Your password reset code is:</p>
      <h2>${otp}</h2>
      <p>This code will expire in ${process.env.OTP_TTL_MINUTES || 15} minutes.</p>
      <p>If you didn't request this, ignore this email.</p>
    `;
    await sendMail({
      to: user.email,
      subject: "Your password reset code",
      html,
      text: `Your OTP: ${otp}. Expires in ${process.env.OTP_TTL_MINUTES || 15} minutes.`,
    });

    return res.json({ message: "If an account exists, an email has been sent." });
  } catch (err) {
    console.error("forgotPassword error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const verifyOtpAndResetHandler = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) return res.status(400).json({ message: "Email, otp and newPassword required" });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid request" });

    const { ok, reset, reason } = await verifyOtpForUser(user.id, otp);
    if (!ok) {
      if (reason === "no_valid_otp") return res.status(400).json({ message: "No valid OTP found or it expired" });
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // set new password and mark reset used
    await setNewPassword(user.id, newPassword);
    await markResetUsed(reset.id);

    return res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("verifyOtpAndReset error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
