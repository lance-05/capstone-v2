import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import LogoIcon from "../assets/farmpass-logo.png";
import SuccessIcon from "../assets/success-icon.svg";

/* ── Philippine address data ── */
const PH_REGIONS = [
  "Region I – Ilocos Region","Region II – Cagayan Valley","Region III – Central Luzon",
  "Region IV-A – CALABARZON","Region IV-B – MIMAROPA","Region V – Bicol Region",
  "Region VI – Western Visayas","Region VII – Central Visayas","Region VIII – Eastern Visayas",
  "Region IX – Zamboanga Peninsula","Region X – Northern Mindanao","Region XI – Davao Region",
  "Region XII – SOCCSKSARGEN","Region XIII – Caraga","NCR – National Capital Region",
  "CAR – Cordillera Administrative Region","BARMM – Bangsamoro",
];
const PROVINCES_BY_REGION = {
  "Region I – Ilocos Region": ["Ilocos Norte","Ilocos Sur","La Union","Pangasinan"],
  "Region II – Cagayan Valley": ["Batanes","Cagayan","Isabela","Nueva Vizcaya","Quirino"],
  "Region III – Central Luzon": ["Aurora","Bataan","Bulacan","Nueva Ecija","Pampanga","Tarlac","Zambales"],
  "Region IV-A – CALABARZON": ["Batangas","Cavite","Laguna","Quezon","Rizal"],
  "Region IV-B – MIMAROPA": ["Marinduque","Occidental Mindoro","Oriental Mindoro","Palawan","Romblon"],
  "Region V – Bicol Region": ["Albay","Camarines Norte","Camarines Sur","Catanduanes","Masbate","Sorsogon"],
  "Region VI – Western Visayas": ["Aklan","Antique","Capiz","Guimaras","Iloilo","Negros Occidental"],
  "Region VII – Central Visayas": ["Bohol","Cebu","Negros Oriental","Siquijor"],
  "Region VIII – Eastern Visayas": ["Biliran","Eastern Samar","Leyte","Northern Samar","Samar","Southern Leyte"],
  "Region IX – Zamboanga Peninsula": ["Zamboanga del Norte","Zamboanga del Sur","Zamboanga Sibugay"],
  "Region X – Northern Mindanao": ["Bukidnon","Camiguin","Lanao del Norte","Misamis Occidental","Misamis Oriental"],
  "Region XI – Davao Region": ["Compostela Valley","Davao del Norte","Davao del Sur","Davao Occidental","Davao Oriental"],
  "Region XII – SOCCSKSARGEN": ["Cotabato","Sarangani","South Cotabato","Sultan Kudarat"],
  "Region XIII – Caraga": ["Agusan del Norte","Agusan del Sur","Dinagat Islands","Surigao del Norte","Surigao del Sur"],
  "NCR – National Capital Region": ["Metro Manila"],
  "CAR – Cordillera Administrative Region": ["Abra","Apayao","Benguet","Ifugao","Kalinga","Mountain Province"],
  "BARMM – Bangsamoro": ["Basilan","Lanao del Sur","Maguindanao","Sulu","Tawi-Tawi"],
};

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

/* Password strength */
function checkStrength(pw) {
  if (!pw) return { width: "0%", color: "#6c757d", label: "Must be 8+ characters with uppercase, lowercase, number, and symbol" };
  if (pw.length < 8) return { width: "25%", color: "#dc3545", label: `Weak — ${8 - pw.length} more character${8 - pw.length === 1 ? "" : "s"} needed` };
  let score = 0;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return [
    { width: "40%",  color: "#ffc107", label: "Fair" },
    { width: "40%",  color: "#ffc107", label: "Fair" },
    { width: "70%",  color: "#17a2b8", label: "Good" },
    { width: "85%",  color: "#17a2b8", label: "Good" },
    { width: "100%", color: "#28a745", label: "Strong" },
  ][score];
}

/* Shared classes */
const inputCls = `reg-input box-border w-full px-4 py-[13px] border-[1.5px] border-primary-mid rounded-lg
  text-[15px] text-[#111] bg-white outline-none font-jakarta
  transition-[border-color,box-shadow] duration-200 placeholder:text-[#aaa]
  focus:border-primary focus:shadow-[0_0_0_3px_rgba(10,42,26,0.1)]`;

const labelCls = "block font-bold text-[#1a1a1a] text-[0.95rem] mb-[0.6rem]";
const hintCls  = "text-[0.82rem] text-[#888] mt-[0.4rem]";

/* SelectField */
function SelectField({ value, onChange, options, placeholder, disabled }) {
  return (
    <select value={value} onChange={onChange} disabled={disabled}
      className={`box-border w-full px-4 py-[13px] border-[1.5px] border-primary-mid rounded-lg
        text-[15px] bg-white outline-none font-jakarta cursor-pointer appearance-none
        transition-[border-color,box-shadow] duration-200
        focus:border-primary focus:shadow-[0_0_0_3px_rgba(10,42,26,0.1)]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${value === "" ? "text-[#aaa]" : "text-[#111]"}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23555' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: "36px",
      }}>
      <option value="" disabled style={{ color: "#aaa" }}>{placeholder}</option>
      {options.map(o => <option key={o} value={o} style={{ color: "#111" }}>{o}</option>)}
    </select>
  );
}

/* Eye toggle */
function PwToggle({ show, onToggle }) {
  return (
    <button type="button" onClick={onToggle}
      className="absolute right-[14px] top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer
        text-[#888] flex items-center p-1 rounded-full transition-colors duration-200 hover:text-primary">
      {show ? <EyeClosed /> : <EyeOpen />}
    </button>
  );
}

// Step definitions 
const STEPS = [
  { n: 1, label: "Personal Info" },
  { n: 2, label: "Address" },
  { n: 3, label: "Account Setup" },
  { n: 4, label: "Verification" },
];

// Main Component 
export default function Register() {
  const navigate = useNavigate();
  const [step,    setStep]    = useState(1);
  const [success, setSuccess] = useState(false);
  const [error,   setError]   = useState("");

  /* Step 1 */
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [phone,     setPhone]     = useState("");

  /* Step 2 */
  const [region,   setRegion]   = useState("");
  const [province, setProvince] = useState("");
  const [city,     setCity]     = useState("");
  const [brgy,     setBrgy]     = useState("");
  const [address,  setAddress]  = useState("");

  /* Step 3 */
  const [username,  setUsername]  = useState("");
  const [password,  setPassword]  = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw,    setShowPw]    = useState(false);
  const [showCPw,   setShowCPw]   = useState(false);
  const [terms,     setTerms]     = useState(false);

  /* Step 4 */
  const [otp, setOtp] = useState(["","","","","",""]);
  const otpRefs = [useRef(),useRef(),useRef(),useRef(),useRef(),useRef()];

  const strength     = checkStrength(password);
  const provinceOpts = region ? (PROVINCES_BY_REGION[region] || []) : [];
  const getState     = (n) => n < step ? "completed" : n === step ? "active" : "";

  const handleRegionChange = (e) => { setRegion(e.target.value); setProvince(""); setCity(""); setBrgy(""); };

  const validate = () => {
    setError("");
    if (step === 1 && (!firstName || !lastName || !email || !phone))
      return setError("Please fill in all required fields."), false;
    if (step === 2 && (!region || !province || !city || !brgy || !address))
      return setError("Please fill in all address fields."), false;
    if (step === 3) {
      if (!username || !password || !confirmPw) return setError("Please fill in all required fields."), false;
      if (password !== confirmPw)               return setError("Passwords do not match."), false;
      if (!terms)                               return setError("Please accept the Terms and Conditions."), false;
    }
    if (step === 4 && otp.some(d => d === ""))
      return setError("Please enter the complete 6-digit code."), false;
    return true;
  };

  const nextStep = () => { if (validate()) setStep(s => s + 1); };
  const prevStep = () => { setError(""); setStep(s => s - 1); };
  const submit   = () => { if (validate()) setTimeout(() => setSuccess(true), 1000); };

  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp]; next[i] = val; setOtp(next);
    if (val && i < 5) otpRefs[i + 1].current?.focus();
  };
  const handleOtpKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs[i - 1].current?.focus();
  };

  /* ── Nav buttons ── */
  const BackBtn = () => (
    <div className="w-[120px] h-[45px]">
      <Button label="← Back" bgColor="#f8f9fa" textColor="#212529" baseColor="#dee2e6" onClick={prevStep} />
    </div>
  );
  const NextBtn = ({ label = "Next →", onClick = nextStep }) => (
    <div className="w-[180px] h-[45px]">
      <Button label={label} bgColor="#1b6b3a" textColor="#fff" baseColor="#0a2a1a" onClick={onClick} />
    </div>
  );
  const FormNav = ({ showBack = true }) => (
    <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e9ecef]">
      {showBack ? <BackBtn /> : <div />}
      <NextBtn />
    </div>
  );

  return (
    <div className="font-jakarta bg-primary min-h-screen flex flex-col relative overflow-hidden">

      {/* Dot grid */}
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      {/* Top-right glow */}
      <div className="fixed -top-[150px] -right-[100px] w-[550px] h-[550px] rounded-full pointer-events-none z-0 blur-[60px]"
        style={{ background: "radial-gradient(circle, rgba(27,107,58,0.3) 0%, transparent 70%)" }} />

      {/* Main */}
      <main className="flex-1 px-8 py-12 flex items-start justify-center relative z-[1] max-[640px]:px-5 max-[640px]:py-8">
        <div className="w-full max-w-[700px]">

          {/* Logo */}
          <div className="flex justify-center mb-5"
            style={{ opacity: 0, animation: "regScaleFade 0.5s ease 0.1s forwards" }}>
            <img src={LogoIcon} alt="FarmPass" className="w-[52px] h-[52px] object-contain" />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-archivo text-[2.2rem] text-white mb-2 tracking-[-0.02em]"
              style={{ opacity: 0, animation: "regFadeSlideUp 0.6s ease 0.25s forwards" }}>
              Create Your Account
            </h1>
            <p className="text-white/65 text-[1.05rem]"
              style={{ opacity: 0, animation: "regFadeIn 0.6s ease 0.45s forwards" }}>
              Join FarmPass and manage your livestock transport permits online
            </p>
          </div>

          {/* Progress steps */}
          {!success && (
            <div className="flex justify-center items-center mb-10 max-[320px]:gap-[0.7rem]">
              {STEPS.map(({ n, label }, i) => (
                <div key={n} style={{ display: "contents" }}>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-[50px] h-[50px] rounded-full flex items-center justify-center
                      font-archivo font-bold text-[1.1rem] border-[1.5px] transition-all duration-300 relative z-[1]
                      ${getState(n) === "active"    ? "bg-amber text-primary border-amber shadow-[0_4px_20px_rgba(245,166,35,0.4)]"
                      : getState(n) === "completed" ? "bg-mint text-white border-mint"
                      : "bg-white/[0.12] text-white/50 border-white/15"}`}>
                      {n < step ? "✓" : n}
                    </div>
                    <span className={`text-[0.78rem] font-semibold text-center whitespace-nowrap
                      max-[768px]:text-[0.7rem] max-[320px]:hidden
                      ${getState(n) === "active"    ? "text-amber"
                      : getState(n) === "completed" ? "text-mint"
                      : "text-white/45"}`}>
                      {label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`w-[80px] h-[2px] mb-6 transition-[background] duration-300
                      max-[768px]:w-[40px] max-[320px]:hidden
                      ${n < step ? "bg-mint" : "bg-white/[0.12]"}`} />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="text-[#b91c1c] bg-[#fff0f0] border border-[#fca5a5] rounded-lg px-4 py-[10px] mb-4 text-[14px] font-semibold">
              {error}
            </div>
          )}

          {/* Form card */}
          <div className="bg-white rounded-[20px] px-10 py-10 shadow-[0_24px_64px_rgba(0,0,0,0.35)] max-[768px]:px-6 max-[768px]:py-6">

            {/* STEP 1 */}
            {step === 1 && (
              <div style={{ animation: "stepFadeIn 0.4s ease" }}>
                <h2 className="font-archivo text-[1.5rem] text-primary tracking-[-0.01em] mb-1">Personal Information</h2>
                <p className="text-[#6c757d] text-[0.95rem] mb-8">Tell us about yourself so we can set up your account</p>

                <div className="grid grid-cols-2 gap-5 mb-5 max-[768px]:grid-cols-1">
                  <div>
                    <label className={labelCls}>First Name <span className="text-[#dc3545] ml-0.5">*</span></label>
                    <input className={inputCls} type="text" placeholder="Juan"
                      value={firstName} onChange={e => setFirstName(e.target.value)} autoComplete="off" />
                  </div>
                  <div>
                    <label className={labelCls}>Last Name <span className="text-[#dc3545] ml-0.5">*</span></label>
                    <input className={inputCls} type="text" placeholder="dela Cruz"
                      value={lastName} onChange={e => setLastName(e.target.value)} autoComplete="off" />
                  </div>
                </div>

                <div className="mb-5">
                  <label className={labelCls}>Email Address <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <input className={inputCls} type="email" placeholder="juan@example.com"
                    value={email} onChange={e => setEmail(e.target.value)} autoComplete="off" />
                </div>

                <div className="mb-5">
                  <label className={labelCls}>Mobile Number <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <input className={inputCls} type="tel" placeholder="09XX XXX XXXX"
                    value={phone} onChange={e => setPhone(e.target.value)} autoComplete="off" />
                  <p className={hintCls}>Used for SMS notifications and account verification</p>
                </div>

                <FormNav showBack={false} />
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div style={{ animation: "stepFadeIn 0.4s ease" }}>
                <h2 className="font-archivo text-[1.5rem] text-primary tracking-[-0.01em] mb-1">Your Address</h2>
                <p className="text-[#6c757d] text-[0.95rem] mb-8">Provide your complete Philippine address for permit processing</p>

                <div className="mb-5">
                  <label className={labelCls}>Region <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <SelectField value={region} onChange={handleRegionChange} options={PH_REGIONS} placeholder="Select your region" />
                </div>

                <div className="mb-5">
                  <label className={labelCls}>Province <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <SelectField value={province}
                    onChange={e => { setProvince(e.target.value); setCity(""); setBrgy(""); }}
                    options={provinceOpts}
                    placeholder={region ? "Select your province" : "Select a region first"}
                    disabled={!region} />
                </div>

                <div className="grid grid-cols-2 gap-5 mb-5 max-[768px]:grid-cols-1">
                  <div>
                    <label className={labelCls}>City / Municipality <span className="text-[#dc3545] ml-0.5">*</span></label>
                    <input className={inputCls} type="text" placeholder="e.g. Sariaya"
                      value={city} onChange={e => setCity(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls}>Barangay <span className="text-[#dc3545] ml-0.5">*</span></label>
                    <input className={inputCls} type="text" placeholder="e.g. Poblacion"
                      value={brgy} onChange={e => setBrgy(e.target.value)} />
                  </div>
                </div>

                <div className="mb-5">
                  <label className={labelCls}>Complete Address <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <input className={inputCls} type="text" placeholder="House No., Street Name"
                    value={address} onChange={e => setAddress(e.target.value)} />
                </div>

                <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e9ecef]">
                  <BackBtn /><NextBtn label="Next: Account →" />
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div style={{ animation: "stepFadeIn 0.4s ease" }}>
                <h2 className="font-archivo text-[1.5rem] text-primary tracking-[-0.01em] mb-1">Account Setup</h2>
                <p className="text-[#6c757d] text-[0.95rem] mb-8">Create your login credentials and accept our terms</p>

                <div className="mb-5">
                  <label className={labelCls}>Username <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <input className={inputCls} type="text" placeholder="Choose a username"
                    value={username} onChange={e => setUsername(e.target.value)} autoComplete="off" />
                  <p className={hintCls}>Must be 6–20 characters, letters and numbers only</p>
                </div>

                <div className="mb-5">
                  <label className={labelCls}>Password <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <div className="relative">
                    <input className={`${inputCls} pr-12`} type={showPw ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" />
                    <PwToggle show={showPw} onToggle={() => setShowPw(v => !v)} />
                  </div>
                  <div className="mt-2">
                    <div className="h-[5px] bg-[#e9ecef] rounded-full overflow-hidden mb-1">
                      <div className="h-full rounded-full transition-all duration-300"
                        style={{ width: strength.width, background: strength.color }} />
                    </div>
                    <span className="text-[0.8rem]" style={{ color: strength.color }}>{strength.label}</span>
                  </div>
                </div>

                <div className="mb-5">
                  <label className={labelCls}>Confirm Password <span className="text-[#dc3545] ml-0.5">*</span></label>
                  <div className="relative">
                    <input className={`${inputCls} pr-12`} type={showCPw ? "text" : "password"}
                      placeholder="Re-enter your password"
                      value={confirmPw} onChange={e => setConfirmPw(e.target.value)} autoComplete="new-password" />
                    <PwToggle show={showCPw} onToggle={() => setShowCPw(v => !v)} />
                  </div>
                </div>

                <div className="flex gap-3 items-start mt-4">
                  <input type="checkbox" id="terms" checked={terms} onChange={e => setTerms(e.target.checked)}
                    className="w-[18px] h-[18px] mt-[3px] shrink-0 cursor-pointer accent-primary-mid" />
                  <label htmlFor="terms" className="text-[0.92rem] text-[#555] leading-[1.6] font-normal cursor-pointer">
                    I agree to the{" "}
                    <a href="#" className="text-primary-mid font-semibold no-underline hover:underline">Terms and Conditions</a>{" "}
                    and{" "}
                    <a href="#" className="text-primary-mid font-semibold no-underline hover:underline">Privacy Policy</a>{" "}
                    of FarmPass and the Municipal Agriculture Office.
                  </label>
                </div>

                <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e9ecef]">
                  <BackBtn /><NextBtn label="Next: Verify →" />
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && !success && (
              <div style={{ animation: "stepFadeIn 0.4s ease" }}>
                <h2 className="font-archivo text-[1.5rem] text-primary tracking-[-0.01em] mb-1">Verify Your Number</h2>
                <p className="text-[#6c757d] text-[0.95rem] mb-8">Enter the 6-digit code sent to your mobile number</p>

                <div className="bg-[#f0faf4] border-[1.5px] border-mint rounded-[14px] p-6 my-6">
                  <p className="text-[#333] text-[0.95rem] text-center mb-4">
                    We sent a verification code to{" "}
                    <strong className="text-primary-mid">{phone || "09XX XXX XXXX"}</strong>
                  </p>
                  <div className="flex gap-3 justify-center mb-4 max-[454px]:gap-2 max-[360px]:gap-1">
                    {otp.map((digit, i) => (
                      <input key={i} ref={otpRefs[i]} type="text" inputMode="numeric" maxLength={1} value={digit}
                        onChange={e => handleOtpChange(i, e.target.value)}
                        onKeyDown={e => handleOtpKey(i, e)}
                        className="w-[55px] h-[55px] text-center text-[1.5rem] font-bold border-[1.5px] border-primary-mid
                          rounded-[10px] font-archivo outline-none box-border bg-white text-primary
                          transition-all duration-200
                          focus:border-primary focus:shadow-[0_0_0_3px_rgba(10,42,26,0.1)]
                          max-[454px]:w-[35px] max-[454px]:h-[35px] max-[454px]:text-[1.1rem]
                          max-[360px]:w-[30px] max-[360px]:h-[30px]
                          max-[320px]:text-[1rem]" />
                    ))}
                  </div>
                  <p className="text-center text-[0.88rem] text-[#666]">
                    Didn't receive the code?{" "}
                    <a onClick={() => alert("A new code has been sent.")}
                      className="text-primary-mid font-semibold no-underline hover:underline cursor-pointer">
                      Resend Code
                    </a>
                  </p>
                </div>

                <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e9ecef]">
                  <BackBtn />
                  <div className="w-[180px] h-[45px]">
                    <Button label="Create Account" bgColor="#1b6b3a" textColor="#f5a623" baseColor="#0a2a1a" onClick={submit} />
                  </div>
                </div>
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="text-center py-8" style={{ animation: "stepFadeIn 0.4s ease" }}>
                <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center
                  bg-[#e8f5e9] border-[1.5px] border-mint rounded-full"
                  style={{ animation: "regBounceIn 0.6s ease" }}>
                  <img src={SuccessIcon} alt="Success" className="w-[52px] h-[52px] object-contain" />
                </div>
                <h2 className="font-archivo text-[2rem] text-primary mb-4 tracking-[-0.02em]">
                  Account Created Successfully!
                </h2>
                <p className="text-[#555] text-[1rem] leading-[1.8] mb-8">
                  Welcome to FarmPass! Your account has been created and verified. You can now apply for livestock transport permits online.
                </p>
                <div className="w-[240px] h-[48px] mx-auto">
                  <Button label="Login to Your Account →" bgColor="#1b6b3a" textColor="#f5a623" baseColor="#0a2a1a"
                    onClick={() => navigate("/login")} />
                </div>
              </div>
            )}

          </div>

          {/* Login redirect */}
          {!success && (
            <p className="text-center mt-6 text-[0.92rem] text-white/60">
              Already have an account?{" "}
              <a onClick={() => navigate("/login")}
                className="text-amber font-bold no-underline hover:underline cursor-pointer">
                Login here →
              </a>
            </p>
          )}

        </div>
      </main>

      {/* Scoped keyframes + autofill suppression only */}
      <style>{`
        @keyframes regFadeSlideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes regFadeIn      { from { opacity:0; } to { opacity:1; } }
        @keyframes regScaleFade   { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        @keyframes stepFadeIn     { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes regBounceIn    { 0% { transform:scale(0); } 50% { transform:scale(1.2); } 100% { transform:scale(1); } }
        .reg-input::-webkit-credentials-auto-fill-button,
        .reg-input::-webkit-contacts-auto-fill-button,
        .reg-input::-ms-reveal,
        .reg-input::-ms-clear { display:none !important; visibility:hidden !important; pointer-events:none !important; width:0 !important; height:0 !important; }
      `}</style>
    </div>
  );
}