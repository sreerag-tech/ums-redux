import { useEffect, useState, useRef } from "react";
import { logoutAdmin } from "../features/authSlice";
import { fetchUsers, addUser, updateUser, deleteUser as deleteUserAction } from "../features/usersSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";

interface EditModalProps {
  user: any;
  onClose: () => void;
  onSaved: () => void;
}

function EditModal({ user, onClose, onSaved }: EditModalProps) {
  const [name, setName] = useState(user.name ?? "");
  const [email, setEmail] = useState(user.email ?? "");
  const [saving, setSaving] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const handleSave = async () => {
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    setSaving(true);
    try {
      await dispatch(updateUser({ id: user._id, userData: { name, email } })).unwrap();
      toast.success("User updated successfully.");
      onSaved();
      onClose();
    } catch (error: any) {
      toast.error(error || "Failed to update user.");
    } finally {
      setSaving(false);
    }
  };

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
      onClick={handleBackdrop}
    >
      <div className="glass-card rounded-2xl w-full max-w-md mx-4 overflow-hidden border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
        <div className="flex items-center justify-between px-7 py-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center font-semibold text-sm shadow-[0_0_10px_rgba(239,68,68,0.5)]">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <span className="font-bold text-white tracking-wide">Edit User</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl leading-none transition"
          >
            ×
          </button>
        </div>

        <div className="px-7 py-6 space-y-5 bg-[#0b0f19]">
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-widest text-red-400 font-medium">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl glass-input text-sm focus:border-red-500 focus:ring-red-500"
              placeholder="Full name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-widest text-red-400 font-medium">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled
              className="w-full px-4 py-3 rounded-xl glass-input text-sm opacity-50 cursor-not-allowed border-white/5"
              placeholder="email@example.com"
            />
          </div>
        </div>

        <div className="flex gap-3 px-7 py-5 border-t border-white/10 bg-[#0b0f19]">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm border border-white/20 rounded-xl hover:bg-white/5 transition text-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 px-4 py-2.5 text-sm bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed font-medium"
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

interface AddModalProps {
  onClose: () => void;
  onAdded: () => void;
}

function AddModal({ onClose, onAdded }: AddModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const handleSave = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error("All fields are required.");
      return;
    }
    setSaving(true);
    try {
      await dispatch(addUser({ name, email, password })).unwrap();
      toast.success("User added successfully.");
      onAdded();
      onClose();
    } catch (error: any) {
      toast.error(error || "Failed to add user.");
    } finally {
      setSaving(false);
    }
  };

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
      onClick={handleBackdrop}
    >
      <div className="glass-card rounded-2xl w-full max-w-md mx-4 overflow-hidden border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
        <div className="flex items-center justify-between px-7 py-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center font-semibold text-sm shadow-[0_0_10px_rgba(239,68,68,0.5)]">
              +
            </div>
            <span className="font-bold text-white tracking-wide">Add User</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl leading-none transition"
          >
            ×
          </button>
        </div>

        <div className="px-7 py-6 space-y-5 bg-[#0b0f19]">
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-widest text-red-400 font-medium">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl glass-input text-sm focus:border-red-500 focus:ring-red-500"
              placeholder="Full name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-widest text-red-400 font-medium">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl glass-input text-sm focus:border-red-500 focus:ring-red-500"
              placeholder="email@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-widest text-red-400 font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl glass-input text-sm focus:border-red-500 focus:ring-red-500"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div className="flex gap-3 px-7 py-5 border-t border-white/10 bg-[#0b0f19]">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm border border-white/20 rounded-xl hover:bg-white/5 transition text-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 px-4 py-2.5 text-sm bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed font-medium"
          >
            {saving ? "Creating…" : "Add User"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const { users } = useSelector((state: RootState) => state.users);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(""); // ✅ drives filtering
  const [editingUser, setEditingUser] = useState<any | null>(null);
  const [addingUser, setAddingUser] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null); // ✅ persists across renders without causing re-renders
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const fetchUsersList = async () => {
    try {
      await dispatch(fetchUsers()).unwrap();
    } catch (error: any) {
      toast.error(error || "Failed to fetch users.");
    }
  };

  useEffect(() => {
    fetchUsersList();
  }, []);

  const handleSearch = (value: string) => {
    setSearch(value);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(value);
    }, 400);
  };

  const deleteUser = async (id: string) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-gray-800">Delete this user?</p>
          <div className="flex gap-2">
            <button
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  await dispatch(deleteUserAction(id)).unwrap();
                  toast.success("User deleted.");
                  // We don't necessarily have to refetch since our thunk deletes from state,
                  // but we could if we wanted.
                } catch (error: any) {
                  toast.error(error || "Delete failed.");
                }
              }}
              className="flex-1 px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Delete
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      { duration: Infinity, style: { maxWidth: 260 } }
    );
  };

  const handleLogout = () => {
    dispatch(logoutAdmin());
    navigate("/admin-login", { replace: true });
  };

 
  const filtered = users.filter((u) =>
    u.email.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0b0f19] font-mono text-white relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] rounded-full bg-red-600/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-orange-600/10 blur-[150px] pointer-events-none"></div>

      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontFamily: "monospace", fontSize: "0.8rem", background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" },
          success: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />

      {editingUser && (
        <EditModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSaved={fetchUsersList}
        />
      )}

      {addingUser && (
        <AddModal
          onClose={() => setAddingUser(false)}
          onAdded={fetchUsersList}
        />
      )}

      <header className="glass-card sticky top-0 z-40 border-b-0 border-white/5">
        <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            <span className="heading text-xl font-bold tracking-wider text-white" style={{ textShadow: "0 0 10px rgba(239,68,68,0.5)" }}>
              CONTROL PANEL
            </span>
            <span className="text-xs bg-red-500/20 border border-red-500/50 text-red-400 px-3 py-1 rounded-full font-medium shadow-[0_0_10px_rgba(239,68,68,0.2)]">
              ADMIN
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="px-5 py-2 text-sm border border-white/20 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all"
          >
            Sign out →
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="glass-card p-6 rounded-2xl border-l-4 border-l-red-500">
            <p className="text-xs uppercase tracking-widest text-red-400 mb-1">
              Total Users
            </p>
            <p className="text-4xl font-bold heading text-white drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">
              {users.length}
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl border-l-4 border-l-orange-500">
            <p className="text-xs uppercase tracking-widest text-orange-400 mb-1">
              Filtered
            </p>
            <p className="text-4xl font-bold heading text-white drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              {filtered.length}
            </p>
          </div>
        </div>

        <div className="mb-8 relative z-10 flex justify-between items-center gap-4">
          <div className="relative max-w-md w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400 text-xl font-bold drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]">
              ⌕
            </span>
        
            <input
              type="text"
              placeholder="Search by email..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl glass-input text-sm border-white/10 bg-white/5 focus:border-red-500 focus:ring-1 focus:ring-red-500"
            />
          </div>
          <button
            onClick={() => setAddingUser(true)}
            className="px-5 py-3 text-sm bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-[1.02] transition-all font-medium flex items-center flex-shrink-0 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
          >
            + Add User
          </button>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-12 bg-white/5 px-8 py-4 text-xs uppercase tracking-widest text-red-400/80 font-bold border-b border-white/10">
            <div className="col-span-3">Name</div>
            <div className="col-span-4">Email</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-3 text-right">Actions</div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-500">No users found</div>
          ) : (
            filtered.map((user) => (
              <div
                key={user._id}
                className="grid grid-cols-12 px-8 py-5 border-b border-white/5 last:border-none hover:bg-white/5 transition-colors items-center"
              >
                <div className="col-span-3 flex items-center gap-4">
                  <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-gray-200">{user.name}</span>
                </div>

                <div className="col-span-4 text-gray-300">{user.email}</div>

                <div className="col-span-2 flex items-center gap-2 text-green-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse"></div>
                  Active
                </div>

                <div className="col-span-3 flex gap-3 justify-end relative z-20">
                  <button
                    onClick={() => setEditingUser(user)}
                    className="px-4 py-2 text-xs border border-white/20 text-gray-200 rounded-lg hover:bg-white/10 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(user._id)}
                    className="px-4 py-2 text-xs bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}