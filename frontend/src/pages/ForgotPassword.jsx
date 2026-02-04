import { useState } from "react";
import axiosInstance from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await axiosInstance.post("/api/auth/forgot-password", { email });
      setStatus("If an account exists, an email has been sent.");
      setTimeout(() => navigate("/reset-password", { state: { email } }), 1200);
    } catch (err) {
      setStatus(err.response?.data?.message || "Failed to send OTP");
    }
  };

  return (
    <div>
      <h2>Forgot password</h2>
      <form onSubmit={submit}>
        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="your email"/>
        <button type="submit">Send OTP</button>
      </form>
      <p>{status}</p>
    </div>
  );
}
