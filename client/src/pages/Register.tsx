import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registered successfully!");
      navigate("/");
    } catch {
      alert("Register failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-6 font-mono relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/20 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px]"></div>

      <div className="w-full max-w-md z-10">
        <div className="glass-card rounded-3xl p-10">
          {/* Progress Steps */}
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-1 flex-1 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] ${step <= 2 ? 'bg-cyan-400' : 'bg-white/10 shadow-none'}`}
              />
            ))}
          </div>

          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-8 mx-auto border border-white/20 shadow-[0_0_15px_rgba(192,132,252,0.2)]">
            ✦
          </div>

          <h2 className="heading text-3xl font-bold text-center text-white mb-2 neon-text-purple">Create account</h2>
          <p className="text-center text-gray-400 mb-10">Join us — it only takes a minute</p>

          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-purple-400 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-purple-400 mb-2">Phone number</label>
              <input
                type="text"
                placeholder="phone"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-purple-400 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-purple-400 mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl glass-input text-sm"
              />
            </div>

            <button
              onClick={handleRegister}
              className="w-full neon-button-purple py-4 rounded-2xl text-base mt-6"
            >
              Create Account →
            </button>
          </div>

          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-xs text-gray-500">OR</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          <p className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/")}
              className="text-cyan-400 hover:text-cyan-300 font-medium transition"
            >
              Sign in
            </button>
          </p>

          <p className="text-center text-[10px] text-gray-500 mt-8 leading-relaxed">
            By registering, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}