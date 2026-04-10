import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const { data } = await API.get("/user/profile");
      setUser(data);
    } catch {
      alert("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview instantly
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);

    // Upload to server
    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      await API.post("/user/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchProfile();
    } catch {
      alert("Image upload failed");
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      setSaving(true);
      const { data } = await API.put("/user/profile", user);
      setUser(data);
      alert("Profile updated");
    } catch {
      alert("Update failed");
    } finally {
      setSaving(false);
    }
  };

  const avatarSrc =
    preview ||
    (user?.profileImage
      ? `${import.meta.env.VITE_API_URL}/uploads/${user.profileImage}`
      : null);

  if (!user)
    return (
      <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center font-mono">
        <div className="flex flex-col items-center gap-3 text-cyan-400">
          <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
          <span className="text-sm neon-text-cyan">Loading profile…</span>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0b0f19] flex flex-col font-mono text-white relative overflow-hidden">
      {/* Nav */}
      <nav className="glass-card sticky top-0 z-50 border-b-0 border-white/5">
        <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            <span className="heading text-xl font-bold tracking-wider text-white neon-text-cyan">UMS</span>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 text-sm border border-white/20 rounded-lg hover:bg-white/10 text-gray-300 transition-all"
          >
            ← Back
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center relative z-10 py-16">
        {/* Background glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none"></div>

        <div className="z-10 w-full max-w-md px-6">
          <div className="glass-card rounded-2xl p-10 flex flex-col items-center gap-8">

            {/* Avatar */}
            <div className="flex flex-col items-center gap-3">
              <div
                onClick={handleImageClick}
                className="relative w-28 h-28 rounded-full cursor-pointer group"
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt="Profile"
                    className="w-28 h-28 rounded-full object-cover border-4 border-white/10 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-white/5 flex items-center justify-center border-4 border-white/10 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                    </svg>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  {uploading ? (
                    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                  )}
                </div>
              </div>

              <span className="text-xs text-cyan-500">Click to upload photo</span>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>

            {/* Divider */}
            <div className="w-full border-t border-white/10"></div>

            {/* Form */}
            <div className="w-full flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-cyan-400 uppercase tracking-widest">Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                  placeholder="Your name"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-cyan-400 uppercase tracking-widest">Email</label>
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                  placeholder="your@email.com"
                />
              </div>

              <button
                onClick={handleUpdate}
                disabled={saving}
                className="w-full mt-2 py-3 rounded-xl neon-button-cyan text-sm tracking-wide disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving…
                  </>
                ) : (
                  "Save changes"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="py-8 text-center text-xs text-gray-500 border-t border-white/5 glass-card mt-auto z-10 relative">
        © {new Date().getFullYear()} UMS — All rights reserved
      </footer>
    </div>
  );
}