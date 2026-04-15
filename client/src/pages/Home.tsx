import { useDispatch } from "react-redux";
import { logoutUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex flex-col font-mono relative overflow-hidden text-white">
      {/* Background glowing orbs */}
      <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[20%] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none"></div>

      {/* Nav */}
      <nav className="glass-card sticky top-0 z-50 border-b-0 border-white/5">
        <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            <span className="heading text-xl font-bold tracking-wider text-white neon-text-cyan">UMS</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Profile Icon */}
            <button
              onClick={() => navigate("/profile")}
              title="Go to Profile"
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </button>

            <button
              onClick={handleLogout}
              className="px-5 py-2 text-sm border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/10 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all"
            >
              Sign out →
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex items-center justify-center relative z-10 py-20">
        <div className="absolute w-[800px] h-[800px] border border-white/5 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute w-[580px] h-[580px] border border-cyan-500/10 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[inset_0_0_60px_rgba(34,211,238,0.05)]"></div>

        <div className="text-center max-w-2xl px-6">
          <div className="inline-flex items-center gap-2 glass-card px-5 py-2 rounded-full text-sm text-cyan-400 mb-8 border-cyan-500/30">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            You're signed in
          </div>

          <h1 className="heading text-6xl md:text-7xl font-bold leading-tight text-white mb-6">
            Hello,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 neon-text-cyan">Welcome.</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-md mx-auto">
            You're now logged in to your dashboard.<br />
            Here's a quick overview of your space.
          </p>

          {/* Cards */}
          <div className="flex flex-wrap justify-center gap-6 mt-16">
            {[
              { icon: "📊", title: "Analytics", desc: "Track your metrics", accent: "group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]" },
              { icon: "⚙️", title: "Settings", desc: "Manage preferences", accent: "group-hover:border-purple-400 group-hover:shadow-[0_0_20px_rgba(192,132,252,0.3)]" },
              { icon: "🔔", title: "Alerts", desc: "Stay updated", accent: "group-hover:border-pink-400 group-hover:shadow-[0_0_20px_rgba(244,114,182,0.3)]" },
            ].map((card, i) => (
              <div
                key={i}
                className={`group glass-card rounded-2xl p-8 w-56 transition-all duration-300 cursor-pointer ${card.accent}`}
              >
                <div className="text-4xl mb-5 transform group-hover:-translate-y-2 transition-transform duration-300">{card.icon}</div>
                <div className="heading font-semibold text-lg mb-2 text-white">{card.title}</div>
                <p className="text-sm text-gray-400">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="py-8 text-center text-xs text-gray-500 border-t border-white/5 glass-card mt-auto z-10 relative">
        © {new Date().getFullYear()} UMS — All rights reserved
      </footer>
    </div>
  );
}