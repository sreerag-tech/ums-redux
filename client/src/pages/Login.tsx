import { useState, useEffect } from "react";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { setUserCredentials } from "../features/authSlice";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) navigate("/home", { replace: true });
  }, [navigate]);

  const handleLogin = async () => {
    try {
      const { data } = await API.post("/auth/login", { email, password });
      
      if (data.isAdmin) {
         // prevent admins from logging into user portal if strict bounds are requested
         alert("Admin accounts must login through the control panel.");
         return;
      }
      
      dispatch(setUserCredentials(data));
      navigate("/home");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-6 font-mono relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/20 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px]"></div>

      <div className="w-full max-w-md z-10">
        <div className="glass-card rounded-3xl p-10">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-8 mx-auto border border-white/20 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            🌌
          </div>

          <h2 className="heading text-3xl font-bold text-center text-white mb-2 neon-text-cyan">Welcome back</h2>
          <p className="text-center text-gray-400 mb-10">Sign in to continue</p>

          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-cyan-400 mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-cyan-400 mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl glass-input text-sm"
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full neon-button-cyan py-4 rounded-2xl text-base mt-6"
            >
              Sign In →
            </button>
          </div>

          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-xs text-gray-500">OR</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          <button
            onClick={() => navigate("/register")}
            className="w-full py-4 text-sm border border-white/20 text-white rounded-2xl hover:bg-white/5 transition"
          >
            Create new account
          </button>
        </div>
      </div>
    </div>
  );
}