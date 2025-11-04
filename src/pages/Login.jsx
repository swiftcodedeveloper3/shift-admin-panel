import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import authService from "../services/authServices";
import ShftLogo from '../assets/shift.png';
import { message } from "antd";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // Spinner state

  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (!email || !password) {
        messageApi.error("Please fill in all fields");
        return;
      }
      const resp = await authService.login(email, password);
      console.log(resp);
      if (resp.token) {
        messageApi.success("Login successful");
        navigate("/dashboard", { replace: true });
        localStorage.setItem("isAuth", "true");
      }
    } catch (error) {
      console.log(error, "error");
      messageApi.error(error.response.data.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <>
      {contextHolder}
      <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
        {/* Main content container */}
        <div className="w-full max-w-md mx-auto px-6 py-8 relative z-10">
          {/* Logo section */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              {/* <div className="w-16 h-16 bg-emerald-400 rounded-2xl flex items-center justify-center mr-6 shadow-lg shadow-emerald-400/30">
                <div className="w-8 h-8 border-4 border-black rounded-full relative">
                  <div className="w-3 h-3 bg-black rounded-full absolute top-1 left-1"></div>
                </div>
              </div> */}
              <img className="w-26 h-26" src={ShftLogo} alt="Logo" />
              <span className="text-6xl font-bold text-emerald-400 tracking-wide">
                SHIFT
              </span>
            </div>
          </div>

          {/* Form section */}
          <div className="space-y-8 mb-12">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                onKeyDown={handleKeyDown}
                required
                className="w-full bg-transparent border-0 border-b-2 border-gray-600 focus:border-emerald-400 px-0 py-5 text-white placeholder-gray-500 text-xl focus:outline-none transition-colors duration-300"
              />
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 focus-within:w-full"></div>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                onKeyDown={handleKeyDown}
                required
                className="w-full bg-transparent border-0 border-b-2 border-gray-600 focus:border-emerald-400 px-0 py-5 pr-12 text-white placeholder-gray-500 text-xl focus:outline-none transition-colors duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-emerald-400 transition-colors p-2"
              >
                {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
              </button>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 focus-within:w-full"></div>
            </div>

            <button
              onClick={handleSubmit}
              onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
              disabled={loading}
              className={`w-full bg-emerald-400 hover:bg-emerald-500 text-black font-bold py-5 rounded-full text-xl transition-all duration-200 transform hover:scale-[1.02] cursor-pointer hover:shadow-lg hover:shadow-emerald-400/30 mt-16 flex items-center justify-center gap-2 ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-6 h-6" />
                  Logging in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Gradient orbs */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl"></div>

          {/* Bottom decorative waves */}
          <div className="absolute bottom-0 left-0 right-0 h-60">
            <svg
              className="absolute bottom-0 w-full h-full"
              viewBox="0 0 1200 320"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop
                    offset="0%"
                    stopColor="rgb(16, 185, 129)"
                    stopOpacity="0.3"
                  />
                  <stop
                    offset="100%"
                    stopColor="rgb(20, 184, 166)"
                    stopOpacity="0.2"
                  />
                </linearGradient>
                <linearGradient id="wave2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop
                    offset="0%"
                    stopColor="rgb(16, 185, 129)"
                    stopOpacity="0.5"
                  />
                  <stop
                    offset="100%"
                    stopColor="rgb(20, 184, 166)"
                    stopOpacity="0.4"
                  />
                </linearGradient>
              </defs>
              <path
                d="M0,320 C300,260 500,280 800,220 C900,200 1000,240 1200,200 L1200,320 Z"
                fill="url(#wave1)"
              />
              <path
                d="M0,320 C200,240 400,260 600,200 C800,140 1000,180 1200,160 L1200,320 Z"
                fill="url(#wave2)"
              />
            </svg>
          </div>
        </div>

        {/* Responsive adjustments */}
        <style jsx>{`
          @media (max-width: 640px) {
            .text-6xl {
              font-size: 3rem;
            }
            .w-16 {
              width: 3rem;
            }
            .h-16 {
              height: 3rem;
            }
            .mr-6 {
              margin-right: 1rem;
            }
          }
          @media (max-width: 480px) {
            .text-6xl {
              font-size: 2.5rem;
            }
            .w-16 {
              width: 2.5rem;
            }
            .h-16 {
              height: 2.5rem;
            }
            .mr-6 {
              margin-right: 0.75rem;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default Login;
