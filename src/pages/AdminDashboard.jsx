import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/ui/Toast";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  query,
  orderBy,
} from "firebase/firestore";
import {
  Users,
  Clock,
  ShieldCheck,
  ShieldOff,
  LogOut,
  Loader2,
  Search,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";

// ─── Status badge component ───
function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
    suspended: "bg-red-100 text-red-800 border-red-200",
  };
  const labels = {
    pending: "⏳ Pending",
    approved: "✅ Approved",
    suspended: "🚫 Suspended",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[status] || styles.pending}`}>
      {labels[status] || "Unknown"}
    </span>
  );
}

// ─── Avatar helper ───
function getAvatarGradient(name) {
  const gradients = [
    "from-primary-400 to-primary-600",
    "from-teal-400 to-emerald-600",
    "from-cyan-400 to-blue-600",
    "from-violet-400 to-purple-600",
    "from-rose-400 to-pink-600",
    "from-amber-400 to-orange-600",
  ];
  let hash = 0;
  for (let i = 0; i < (name || "").length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return gradients[Math.abs(hash) % gradients.length];
}

function getInitials(name) {
  return (name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function AdminDashboard() {
  const { user, loading: authLoading, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // uid of profile being acted upon
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // ─── Redirect if not authenticated ───
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/admin/login", { replace: true });
    }
  }, [user, authLoading, navigate]);

  // ─── Real-time listener on profiles collection ───
  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "profiles"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({ uid: d.id, ...d.data() }));
        setProfiles(data);
        setLoading(false);
      },
      (err) => {
        console.error("Firestore listener error:", err);
        toast.error("Failed to load profiles. Check Firestore rules.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // ─── Admin actions ───
  const handleApprove = async (profileId) => {
    setActionLoading(profileId);
    try {
      await updateDoc(doc(db, "profiles", profileId), {
        isVerified: true,
        status: "approved",
      });
      toast.success("Profile approved and verified!");
    } catch (err) {
      console.error("Approve error:", err);
      toast.error("Failed to approve profile.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleSuspend = async (profileId) => {
    setActionLoading(profileId);
    try {
      await updateDoc(doc(db, "profiles", profileId), {
        isVerified: false,
        status: "suspended",
      });
      toast.success("Profile suspended.");
    } catch (err) {
      console.error("Suspend error:", err);
      toast.error("Failed to suspend profile.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReactivate = async (profileId) => {
    setActionLoading(profileId);
    try {
      await updateDoc(doc(db, "profiles", profileId), {
        status: "pending",
        isVerified: false,
      });
      toast.info("Profile set back to pending review.");
    } catch (err) {
      console.error("Reactivate error:", err);
      toast.error("Failed to reactivate profile.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.info("Logged out successfully.");
      navigate("/admin/login", { replace: true });
    } catch {
      toast.error("Failed to log out.");
    }
  };

  // ─── Computed metrics ───
  const totalRegistrations = profiles.length;
  const pendingApprovals = profiles.filter((p) => p.status === "pending").length;
  const verifiedProfessionals = profiles.filter((p) => p.isVerified === true).length;
  const suspendedCount = profiles.filter((p) => p.status === "suspended").length;

  // ─── Filtered profiles ───
  const filteredProfiles = profiles.filter((p) => {
    // Status filter
    if (filterStatus !== "all" && p.status !== filterStatus) return false;

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        (p.name || "").toLowerCase().includes(q) ||
        (p.email || "").toLowerCase().includes(q) ||
        (p.phone || "").toLowerCase().includes(q) ||
        (p.residentAddress || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  // ─── Loading state ───
  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-surface-800">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-surface-500">
            Manage professional profiles and platform access
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-surface-400">
            Signed in as <span className="font-medium text-surface-600">{user?.email}</span>
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg border border-surface-200 px-3 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50 hover:text-danger"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Registrations", value: totalRegistrations, icon: Users, color: "text-primary-600 bg-primary-50" },
          { label: "Pending Approvals", value: pendingApprovals, icon: Clock, color: "text-amber-600 bg-amber-50" },
          { label: "Verified Professionals", value: verifiedProfessionals, icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50" },
          { label: "Suspended", value: suspendedCount, icon: ShieldOff, color: "text-red-600 bg-red-50" },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-surface-200 bg-white p-5 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${metric.color}`}>
                <metric.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-surface-800 font-display">
                  {loading ? "—" : metric.value}
                </p>
                <p className="text-xs text-surface-500">{metric.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, phone, or region..."
            className="w-full rounded-xl border border-surface-200 bg-white py-2.5 pl-10 pr-4 text-sm text-surface-800 shadow-sm transition-all focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="appearance-none rounded-xl border border-surface-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-surface-700 shadow-sm transition-all focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="suspended">Suspended</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center rounded-2xl border border-surface-200 bg-white py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
        </div>
      ) : filteredProfiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-surface-300 bg-surface-50 py-20 text-center">
          <AlertTriangle className="mb-3 h-10 w-10 text-surface-300" />
          <h3 className="font-display text-lg font-semibold text-surface-700">
            {profiles.length === 0 ? "No registrations yet" : "No matching profiles"}
          </h3>
          <p className="mt-1 text-sm text-surface-500">
            {profiles.length === 0
              ? "Profiles will appear here once professionals register."
              : "Try adjusting your search or filter."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-surface-200 bg-white shadow-card">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-surface-100 bg-surface-50">
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-surface-500">Professional</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-surface-500">Contact</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-surface-500">Region</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-surface-500">Status</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-surface-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {filteredProfiles.map((profile) => (
                  <tr key={profile.uid} className="transition-colors hover:bg-surface-50">
                    {/* Professional */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {profile.imageUrl ? (
                          <img
                            src={profile.imageUrl}
                            alt={profile.name}
                            className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                          />
                        ) : (
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${getAvatarGradient(profile.name)} ring-2 ring-white shadow-sm`}>
                            <span className="text-xs font-bold text-white">{getInitials(profile.name)}</span>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-surface-800">
                            {profile.name || "—"}
                            {profile.age && <span className="ml-1.5 text-xs font-normal text-surface-500">({profile.age} yrs)</span>}
                          </p>
                          <p className="text-xs text-surface-400">
                            {profile.speciality || "General"}
                            {profile.monthlyRate ? ` • ₹${profile.monthlyRate}/mo` : ""}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="px-5 py-4">
                      <div className="space-y-0.5">
                        <p className="flex items-center gap-1 text-xs text-surface-600">
                          <Mail className="h-3 w-3 text-surface-400" />
                          {profile.email || "—"}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-surface-600">
                          <Phone className="h-3 w-3 text-surface-400" />
                          {profile.phone || "—"}
                        </p>
                      </div>
                    </td>

                    {/* Region */}
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-1 text-xs text-surface-600 max-w-[200px] truncate">
                        <MapPin className="h-3 w-3 shrink-0 text-surface-400" />
                        {profile.residentAddress || "—"}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={profile.status || "pending"} />
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {profile.status !== "approved" && (
                          <button
                            onClick={() => handleApprove(profile.uid)}
                            disabled={actionLoading === profile.uid}
                            className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-all hover:bg-emerald-100 disabled:opacity-50"
                          >
                            {actionLoading === profile.uid ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <ShieldCheck className="h-3 w-3" />
                            )}
                            Approve
                          </button>
                        )}
                        {profile.status !== "suspended" && (
                          <button
                            onClick={() => handleSuspend(profile.uid)}
                            disabled={actionLoading === profile.uid}
                            className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition-all hover:bg-red-100 disabled:opacity-50"
                          >
                            {actionLoading === profile.uid ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <ShieldOff className="h-3 w-3" />
                            )}
                            Suspend
                          </button>
                        )}
                        {profile.status === "suspended" && (
                          <button
                            onClick={() => handleReactivate(profile.uid)}
                            disabled={actionLoading === profile.uid}
                            className="flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-all hover:bg-amber-100 disabled:opacity-50"
                          >
                            {actionLoading === profile.uid ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <Clock className="h-3 w-3" />
                            )}
                            Reactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-surface-100 md:hidden">
            {filteredProfiles.map((profile) => (
              <div key={profile.uid} className="p-4 space-y-3">
                <div className="flex items-center gap-3">
                  {profile.imageUrl ? (
                    <img src={profile.imageUrl} alt={profile.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow-sm" />
                  ) : (
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${getAvatarGradient(profile.name)} ring-2 ring-white shadow-sm`}>
                      <span className="text-sm font-bold text-white">{getInitials(profile.name)}</span>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-surface-800 truncate">
                      {profile.name || "—"}
                      {profile.age && <span className="ml-1 text-xs font-normal text-surface-500">({profile.age})</span>}
                    </p>
                    <p className="text-xs text-surface-400 truncate">
                      {profile.speciality || "General"}
                      {profile.monthlyRate ? ` • ₹${profile.monthlyRate}` : ""}
                    </p>
                    <p className="text-xs text-surface-400 truncate">{profile.email || "—"}</p>
                  </div>
                  <StatusBadge status={profile.status || "pending"} />
                </div>
                <div className="flex items-center gap-1 text-xs text-surface-500">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">{profile.residentAddress || "—"}</span>
                </div>
                <div className="flex gap-2">
                  {profile.status !== "approved" && (
                    <button
                      onClick={() => handleApprove(profile.uid)}
                      disabled={actionLoading === profile.uid}
                      className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-50 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                    >
                      {actionLoading === profile.uid ? <Loader2 className="h-3 w-3 animate-spin" /> : <ShieldCheck className="h-3 w-3" />}
                      Approve
                    </button>
                  )}
                  {profile.status !== "suspended" ? (
                    <button
                      onClick={() => handleSuspend(profile.uid)}
                      disabled={actionLoading === profile.uid}
                      className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      {actionLoading === profile.uid ? <Loader2 className="h-3 w-3 animate-spin" /> : <ShieldOff className="h-3 w-3" />}
                      Suspend
                    </button>
                  ) : (
                    <button
                      onClick={() => handleReactivate(profile.uid)}
                      disabled={actionLoading === profile.uid}
                      className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-amber-50 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-50"
                    >
                      {actionLoading === profile.uid ? <Loader2 className="h-3 w-3 animate-spin" /> : <Clock className="h-3 w-3" />}
                      Reactivate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Count footer */}
      {!loading && filteredProfiles.length > 0 && (
        <p className="mt-4 text-center text-xs text-surface-400">
          Showing {filteredProfiles.length} of {profiles.length} registrations
        </p>
      )}
    </div>
  );
}
