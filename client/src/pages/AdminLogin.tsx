import { useState, useEffect } from "react";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { setAdminCredentials } from "../features/authSlice";
import { useNavigate } from "react-router";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) navigate("/admin", { replace: true });
  }, [navigate]);

  const handleAdminLogin = async () => {
    try {
      const { data } = await API.post("/auth/login", { email, password });
      
      if (!data.isAdmin) {
          alert("Unauthorized: You must be an admin to login here.");
          return;
      }
      
      dispatch(setAdminCredentials(data));
      navigate("/admin");
    } catch {
      alert("Admin login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-6 font-mono relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-red-600/20 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-orange-600/20 blur-[120px]"></div>

      <div className="w-full max-w-md z-10">
        <div className="glass-card rounded-3xl p-10 border border-red-500/20">
          
          <div className="w-14 h-14 mx-auto mb-8 bg-white/10 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(239,68,68,0.3)] border border-red-500/30">
            🔐
          </div>

         
          <h2 className="heading text-3xl font-bold text-center text-white mb-2" style={{ textShadow: "0 0 10px rgba(239, 68, 68, 0.7), 0 0 20px rgba(239, 68, 68, 0.4)" }}>
            Admin Login
          </h2>
          <p className="text-center text-gray-400 mb-10">
            Access the control panel
          </p>

          
          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-red-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 backdrop-blur-md focus:border-red-400 focus:ring-1 focus:ring-red-400 focus:outline-none transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-red-400 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 backdrop-blur-md focus:border-red-400 focus:ring-1 focus:ring-red-400 focus:outline-none transition-all text-sm"
              />
            </div>

            <button
              onClick={handleAdminLogin}
              className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(239,68,68,0.5)] text-white font-bold py-4 rounded-2xl transition-all duration-300 text-base mt-4"
            >
              Sign in as Admin →
            </button>
          </div>

          
          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-xs text-gray-500">OR</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

         
          <button
            onClick={() => navigate("/")}
            className="w-full py-4 text-sm border border-white/20 text-white rounded-2xl hover:bg-white/5 transition flex items-center justify-center gap-2"
          >
            ← Back to User Login
          </button>
        </div>

      
        <p className="text-center text-xs text-red-400/70 mt-8 font-bold tracking-widest uppercase">
          Restricted access — Authorized personnel only
        </p>
      </div>
    </div>
  );
}