import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    otp: ""
  });

  const [otpSent, setOtpSent] = useState(false);
  const [loadingOtp, setLoadingOtp] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendOtp = async () => {
    if (!form.email) {
      alert("Please enter email first");
      return;
    }

    try {
      setLoadingOtp(true);
      await api.post("/auth/send-otp", { email: form.email });
      setOtpSent(true);
      alert("OTP sent to your email");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoadingOtp(false);
    }
  };

  const handleSignup = async () => {
    try {
      await api.post("/auth/signup", form);
      alert("Signup successful. Please signin.");
      navigate("/signin");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="auth-subtitle">
          Track your income and expenses in one place
        </p>

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <div className="otp-row">
          <input
            name="otp"
            placeholder="OTP"
            value={form.otp}
            onChange={handleChange}
          />

          <button
            className="secondary"
            onClick={sendOtp}
            disabled={loadingOtp || otpSent}
          >
            {otpSent ? "Sent" : "Send OTP"}
          </button>
        </div>

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button onClick={handleSignup}>
          Signup
        </button>

        <p className="auth-footer">
          Already have an account?
          <span onClick={() => navigate("/signin")}> Sign in</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
