
import React, { useState, useEffect } from "react";
import "../Css/Login.css";

function generateCaptcha() {
  const type = Math.floor(Math.random() * 3);

  // Type 1: Mathematical CAPTCHA
  if (type === 0) {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;

    return {
      question: `What is ${a} + ${b}?`,
      answer: String(a + b),
    };
  }

  // Type 2: Random text CAPTCHA
  if (type === 1) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";

    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }

    return {
      question: `Enter this code: ${code}`,
      answer: code,
    };
  }

  // Type 3: Subtraction CAPTCHA
  const a = Math.floor(Math.random() * 20) + 10;
  const b = Math.floor(Math.random() * 9) + 1;

  return {
    question: `What is ${a} - ${b}?`,
    answer: String(a - b),
  };
}

function Login({ isOpen, onClose }) {
  const [loginType, setLoginType] = useState("email");
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isOpen) {
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      setLoginType("email");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      captchaInput.trim().toUpperCase() !==
      captcha.answer.toUpperCase()
    ) {
      alert("Incorrect CAPTCHA. Please try again.");
      refreshCaptcha();
      return;
    }

    alert(
      "CAPTCHA verified. Connect your authentication backend to continue."
    );

    // Connect Firebase / backend authentication here.
  };

  const handleGoogleLogin = () => {
    // Connect Google OAuth authentication here.
    alert("Google authentication integration is required.");
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div
        className="login-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="login-close" onClick={onClose}>
          &times;
        </button>

        <div className="login-logo">
          <h2>Dharma</h2>
          <span>Fin Solution</span>
        </div>

        <h2 className="login-heading">Welcome Back!</h2>

        <p className="login-subtitle">
          Login to your Dharma Fin Solution account
        </p>

        {/* Google Login */}

        <button
          type="button"
          className="google-login-btn"
          onClick={handleGoogleLogin}
        >
          <span>🌐</span> Continue with Google
        </button>

        <div className="login-divider">
          <span>OR LOGIN WITH</span>
        </div>

        {/* Login Options */}

        <div className="login-tabs">
          <button
            className={loginType === "email" ? "active" : ""}
            onClick={() => setLoginType("email")}
          >
            Email
          </button>

          <button
            className={loginType === "phone" ? "active" : ""}
            onClick={() => setLoginType("phone")}
          >
            Phone
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {loginType === "email" ? (
            <>
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </>
          ) : (
            <>
              <label>Phone Number</label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              {/* Phone OTP backend integration required */}
              <p className="otp-note">
                Phone login requires OTP verification.
              </p>
            </>
          )}

          {/* CAPTCHA */}

          <label>Security Verification</label>

          <div className="captcha-box">
            <span>{captcha.question}</span>

            <button
              type="button"
              onClick={refreshCaptcha}
              title="Refresh CAPTCHA"
            >
              ↻
            </button>
          </div>

          <input
            type="text"
            placeholder="Enter CAPTCHA answer"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            required
          />

          <button type="submit" className="login-submit-btn">
            Login
          </button>
        </form>

        <p className="login-footer">
          Don't have an account?{" "}
          <span>Create Account</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
