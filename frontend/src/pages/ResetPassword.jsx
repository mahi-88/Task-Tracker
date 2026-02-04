import { useState } from "react";
import axiosInstance from "../api/axios";
import { useLocation, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const loc = useLocation();
  const navigate = useNavigate();
  const initialEmail = loc.state?.email || "";
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("/api/auth/reset-password", { email, otp, newPassword });
      setStatus("Password updated. Redirecting to login...");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setStatus(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div>
      <h2>Reset password</h2>
      <form onSubmit={submit}>
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="your email"/>
        <input type="text" required value={otp} onChange={e=>setOtp(e.target.value)} placeholder="OTP code"/>
        <input type="password" required value={newPassword} onChange={e=>setNewPassword(e.target.value)} placeholder="New password"/>
        <button type="submit">Reset</button>
      </form>
      <p>{status}</p>
    </div>
  );
}
