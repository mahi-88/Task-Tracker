import bcrypt from "bcryptjs";
import prisma from "../prismaClientNew.js";
import { generateOtp, getExpiryDate } from "../utils/otp.js";

const OTP_LENGTH = Number(process.env.OTP_LENGTH || 6);
const OTP_TTL_MIN = Number(process.env.OTP_TTL_MINUTES || 15);

// create OTP and save hashed
export const createPasswordResetForUser = async (userId) => {
  const otp = generateOtp(OTP_LENGTH);
  const otpHash = await bcrypt.hash(otp, 10);
  const expiresAt = getExpiryDate(OTP_TTL_MIN);

  const reset = await prisma.passwordReset.create({
    data: {
      userId,
      otpHash,
      expiresAt,
    },
  });

  return { otp, reset };
};

export const verifyOtpForUser = async (userId, otp) => {
  // find the most recent unused reset for this user
  const reset = await prisma.passwordReset.findFirst({
    where: {
      userId,
      used: false,
      expiresAt: { gt: new Date() }, // not expired
    },
    orderBy: { createdAt: "desc" },
  });

  if (!reset) return { ok: false, reason: "no_valid_otp" };

  const match = await bcrypt.compare(otp, reset.otpHash);
  if (!match) return { ok: false, reason: "invalid_otp" };

  return { ok: true, reset };
};

export const markResetUsed = async (resetId) => {
  await prisma.passwordReset.update({
    where: { id: resetId },
    data: { used: true },
  });
};

export const setNewPassword = async (userId, newPassword) => {
  const hashed = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { id: userId },
    data: { password: hashed },
  });
};
