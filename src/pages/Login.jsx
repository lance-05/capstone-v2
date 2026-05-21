import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import logo from "../assets/farmpass-logo.png";
import loginBg from "../assets/login-bg.png";

/* Eye icons */
const EyeOpen = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const EyeClosed = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

const FEATURES = [
  "Submit and track permit applications",
  "Receive real-time SMS notifications",
  "Download permits with QR codes",
  "Monitor livestock transport checkpoints",
  "Secure and encrypted document storage",
];

const inputCls = `box-border w-full px-4 py-[13px] border-[1.5px] border-primary-mid rounded-lg text-[15px] text-[#333]
  bg-white outline-none font-jakarta transition-[border-color,box-shadow] duration-200
  placeholder:text-[#bbb] focus:border-primary focus:shadow-[0_0_0_3px_rgba(10,42,26,0.08)]
  [&::-webkit-credentials-auto-fill-button]:hidden [&::-webkit-contacts-auto-fill-button]:hidden
  [&::-ms-reveal]:hidden [&::-ms-clear]:hidden`;

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email,        setEmail]        = useState("");
  const [password,     setPassword]     = useState("");
  const [rememberMe,   setRememberMe]   = useState(true);

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-white font-jakarta">

      {/* LEFT PANEL */}
      <div className="relative w-[40%] overflow-hidden flex items-center justify-center px-12 py-[60px] max-[679px]:hidden">

        {/* Background image */}
        <img src={loginBg} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* gradient overlay */}
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(6,26,15,0.39) 0%, rgba(8,32,18,0.6) 50%, rgba(6,26,15,0.92) 100%)" }} />

        {/* diagonal stripe texture */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "repeating-linear-gradient(-55deg,transparent,transparent 2rem,rgba(255,255,255,0.012) 2rem,rgba(255,255,255,0.012) 2.1rem)" }} />

        {/* Content */}
        <div className="relative z-[2]">
          <h1 className="font-archivo text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1] text-white mb-5"
            style={{ opacity: 0, animation: "loginFadeUp 0.7s ease 0.7s forwards" }}>
            Welcome Back to<br />FarmPass
          </h1>
          <p className="text-[16px] text-white/[0.72] leading-[1.55] mb-9 max-w-[380px]"
            style={{ opacity: 0, animation: "loginFadeUp 0.6s ease 0.85s forwards" }}>
            Login to manage your livestock transport permit applications and track real-time status updates.
          </p>
          <ul className="flex flex-col gap-[14px] list-none p-0 m-0">
            {FEATURES.map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-white/[0.85] text-[15.5px]"
                style={{ opacity: 0, animation: `loginFadeLeft 0.5s ease ${0.9 + i * 0.1}s forwards` }}>
                <span className="text-[#7fffd4] text-[16px] font-bold shrink-0">✓</span>
                {feat}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/*RIGHT PANEL*/}
      <div className="flex-1 bg-white flex items-center justify-center px-[50px] py-[60px] max-[679px]:w-full max-[679px]:px-6 max-[679px]:py-10">
        <div className="w-full max-w-[440px]">

          {/* Mobile logo */}
          <div className="hidden max-[679px]:flex justify-center mb-6">
            <img src={logo} alt="FarmPass" className="w-12 h-12 object-contain" />
          </div>

          <h2 className="font-archivo text-[clamp(1.8rem,4vw,3.125rem)] text-primary mb-[10px]"
            style={{ opacity: 0, animation: "loginFadeUp 0.6s ease 0.5s forwards" }}>
            Login
          </h2>
          <p className="text-[15px] text-[#888] mb-11"
            style={{ opacity: 0, animation: "loginFadeIn 0.6s ease 0.65s forwards" }}>
            Enter your credentials to access your dashboard
          </p>

          {/* Email */}
          <div className="mb-6" style={{ opacity: 0, animation: "loginFadeUp 0.5s ease 0.9s forwards" }}>
            <label className="block text-[14px] font-bold text-[#111] mb-2">Username or Email:</label>
            <input className={inputCls} type="text" placeholder="Enter your username or email"
              value={email} onChange={e => setEmail(e.target.value)} autoComplete="off" />
          </div>

          {/* Password */}
          <div className="mb-6" style={{ opacity: 0, animation: "loginFadeUp 0.5s ease 1.1s forwards" }}>
            <label className="block text-[14px] font-bold text-[#111] mb-2">Password:</label>
            <div className="relative">
              <input className={`${inputCls} pr-12`}
                type={showPassword ? "text" : "password"} placeholder="Enter your password"
                value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" />
              <button type="button" onClick={() => setShowPassword(v => !v)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-[#888] flex items-center p-1 rounded-full transition-colors duration-200 hover:text-primary">
                {showPassword ? <EyeClosed /> : <EyeOpen />}
              </button>
            </div>
          </div>

          {/* Remember / Forgot */}
          <div className="flex items-center justify-between mb-7"
            style={{ opacity: 0, animation: "loginFadeIn 0.5s ease 1.25s forwards" }}>
            <label className="flex items-center gap-2 text-[14px] text-[#444] cursor-pointer select-none">
              <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)}
                className="w-4 h-4 cursor-pointer accent-primary-mid" />
              Remember me
            </label>
            <a href="/forgot-password" className="text-[14px] font-bold text-[#111] no-underline hover:underline cursor-pointer">
              Forgot Password?
            </a>
          </div>

          {/* Login button */}
          <div className="mb-4" style={{ opacity: 0, animation: "loginFadeUp 0.5s ease 1.4s forwards" }}>
            <Button label="Login" bgColor="#ffffff" textColor="#1b4332" baseColor="#1b4332" />
          </div>

          <p className="text-center text-[14px] text-[#aaa] mb-4"
            style={{ opacity: 0, animation: "loginFadeIn 0.5s ease 1.55s forwards" }}>
            Don't have an account?
          </p>

          {/* Create account */}
          <div className="mb-4" style={{ opacity: 0, animation: "loginFadeUp 0.5s ease 1.65s forwards" }}>
            <Button label="Create Free Account >>" bgColor="#1b6b3a" textColor="#f5a623" baseColor="#0a2a1a"
              onClick={() => navigate("/register")} />
          </div>

        </div>
      </div>

      <style>{`
        @keyframes loginFadeUp   { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes loginFadeLeft { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
        @keyframes loginFadeIn   { from { opacity:0; } to { opacity:1; } }
      `}</style>
    </div>
  );
}