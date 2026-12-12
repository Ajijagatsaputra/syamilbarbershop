import { useState, useEffect, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Scissors,
  User,
  Plus,
  Home,
  LogOut,
  History,
  LayoutDashboard,
} from "lucide-react";
import api from "@/services/api";
import { toast } from "sonner";
import {
  AppointmentItem,
  DashboardTab,
  MemberTier,
  ServiceItem,
  UserProfile,
  normalizePhone,
} from "./types";
import { OverviewTab } from "./components/OverviewTab";
import { BookingsTab } from "./components/BookingsTab";
import { ServicesTab } from "./components/ServicesTab";
import { ProfileTab } from "./components/ProfileTab";
import { DashboardModals } from "./components/DashboardModals";

const CustomerDashboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedTicket, setSelectedTicket] = useState<AppointmentItem | null>(null);
  const [cancelTarget, setCancelTarget] = useState<AppointmentItem | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const fetchDashboardData = useCallback((currentUser: UserProfile) => {
    setIsLoading(true);
    Promise.all([
      api.get("/appointments").catch(() => ({ data: [] })),
      api.get("/services").catch(() => ({ data: [] })),
    ])
      .then(([aptRes, srvRes]) => {
        const allAppointments: AppointmentItem[] = Array.isArray(aptRes.data)
          ? aptRes.data
          : [];
        const allServices: ServiceItem[] = Array.isArray(srvRes.data)
          ? srvRes.data
          : [];

        const savedIdsRaw = localStorage.getItem("my_booking_ids");
        const savedIds: number[] = savedIdsRaw ? JSON.parse(savedIdsRaw) : [];

        const userNameLower = (currentUser?.name || "").trim().toLowerCase();
        const userPhoneNorm = normalizePhone(currentUser?.phone);

        const myAppointments = allAppointments.filter((apt) => {
          if (savedIds.includes(apt.id)) return true;
          const aptNameLower = (apt.customer?.name || "").trim().toLowerCase();
          const aptPhoneNorm = normalizePhone(apt.customer?.phone);

          if (userPhoneNorm && aptPhoneNorm && userPhoneNorm === aptPhoneNorm) return true;
          if (userNameLower && aptNameLower && userNameLower === aptNameLower) return true;
          return false;
        });

        myAppointments.sort((a, b) => {
          const dateCompare = String(b.date).localeCompare(String(a.date));
          return dateCompare !== 0
            ? dateCompare
            : String(b.time).localeCompare(String(a.time));
        });

        setAppointments(myAppointments);
        setServices(allServices.filter((s) => !s.status || s.status === "active"));
      })
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userJson = localStorage.getItem("user");

    if (!token) {
      navigate("/auth/login");
      return;
    }

    let parsedUser: UserProfile = {
      name: "Pelanggan Syamil",
      email: "customer@syamil.com",
      phone: "",
      role: "customer",
    };

    if (userJson) {
      try {
        parsedUser = JSON.parse(userJson);
      } catch (e) {
        console.error("Error parsing user info", e);
      }
    }

    setUser(parsedUser);
    fetchDashboardData(parsedUser);
  }, [navigate, fetchDashboardData]);

  const activeAppointments = useMemo(
    () => appointments.filter((a) => a.status === "pending" || a.status === "confirmed"),
    [appointments],
  );

  const totalVisits = useMemo(
    () =>
      appointments.filter(
        (a) => a.status === "completed" || a.status === "confirmed",
      ).length,
    [appointments],
  );

  const totalSpent = useMemo(
    () =>
      appointments
        .filter((a) => a.status === "completed" || a.status === "confirmed")
        .reduce((sum, a) => sum + (a.price || a.service?.price || 0), 0),
    [appointments],
  );

  const loyaltyPoints = totalVisits * 50;
  const visitsTowardReward = totalVisits % 5;

  const memberTier: MemberTier = useMemo(() => {
    if (totalVisits >= 10)
      return {
        name: "Royal VIP Member",
        color: "from-amber-400 via-yellow-500 to-orange-500",
        badgeBg: "bg-amber-500 text-zinc-950",
      };
    if (totalVisits >= 4)
      return {
        name: "Gold Gentleman",
        color: "from-amber-300 to-amber-500",
        badgeBg: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
      };
    return {
      name: "Member Reguler",
      color: "from-zinc-200 to-zinc-400",
      badgeBg: "bg-zinc-800 text-zinc-200 border border-zinc-700",
    };
  }, [totalVisits]);

  const handleCancelAppointment = () => {
    if (!cancelTarget) return;
    setIsCancelling(true);
    api
      .put(`/appointments/${cancelTarget.id}/status`, { status: "cancelled" })
      .then(() => {
        setAppointments((prev) =>
          prev.map((item) =>
            item.id === cancelTarget.id ? { ...item, status: "cancelled" } : item,
          ),
        );
        toast.success("Jadwal reservasi berhasil dibatalkan");
        setCancelTarget(null);
      })
      .catch(() => toast.error("Gagal membatalkan reservasi"))
      .finally(() => setIsCancelling(false));
  };

  const handleSaveProfile = (form: { name: string; email: string; phone: string }) => {
    if (!form.name.trim()) {
      toast.error("Nama lengkap tidak boleh kosong");
      return;
    }
    const updated: UserProfile = {
      ...user,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };
    localStorage.setItem("user", JSON.stringify(updated));
    setUser(updated);
    fetchDashboardData(updated);
    toast.success("Profil berhasil diperbarui!");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setShowLogoutDialog(false);
    toast.success("Berhasil keluar dari akun");
    navigate("/auth/login");
  };

  const navItems = [
    { id: "overview" as const, label: "Ringkasan", icon: LayoutDashboard },
    {
      id: "bookings" as const,
      label: "Riwayat Booking",
      icon: History,
      badge: activeAppointments.length > 0 ? activeAppointments.length : undefined,
    },
    { id: "services" as const, label: "Katalog Layanan", icon: Scissors },
    { id: "profile" as const, label: "Profil Saya", icon: User },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-x-hidden selection:bg-amber-500 selection:text-zinc-950">
      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-amber-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-orange-500/5 rounded-full blur-[130px]" />
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-xl border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-bold tracking-tight text-white leading-none">
                SYAMIL
              </span>
              <span className="block text-[10px] sm:text-xs text-amber-400 tracking-widest uppercase font-medium mt-0.5">
                Customer Portal
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5 bg-zinc-900/90 p-1.5 rounded-2xl border border-zinc-800/90">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 shadow-md shadow-amber-500/20"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800/70"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-zinc-950 text-amber-400"
                          : "bg-amber-500/20 text-amber-400"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Button
              asChild
              size="sm"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold rounded-xl shadow-md shadow-amber-500/20 h-9 sm:h-10 px-3.5 sm:px-4 text-xs sm:text-sm"
            >
              <Link to="/client/booking" className="flex items-center gap-1.5">
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Booking Baru</span>
              </Link>
            </Button>

            <Link
              to="/"
              title="Halaman Utama"
              className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <Home className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setShowLogoutDialog(true)}
              title="Keluar Akun"
              className="p-2.5 rounded-xl bg-zinc-900 hover:bg-rose-500/15 text-zinc-400 hover:text-rose-400 border border-zinc-800 hover:border-rose-500/30 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Tab Bar */}
        <div className="flex md:hidden items-center justify-around border-t border-zinc-800/80 bg-zinc-950/95 px-2 py-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl text-[11px] font-semibold transition-all ${
                  isActive ? "text-amber-400" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {isActive && <span className="w-4 h-0.5 rounded-full bg-amber-400" />}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {activeTab === "overview" && (
          <OverviewTab
            user={user}
            appointmentsCount={appointments.length}
            activeAppointments={activeAppointments}
            totalVisits={totalVisits}
            loyaltyPoints={loyaltyPoints}
            visitsTowardReward={visitsTowardReward}
            totalSpent={totalSpent}
            memberTier={memberTier}
            services={services}
            onSwitchTab={setActiveTab}
            onSelectTicket={setSelectedTicket}
            onCancelTarget={setCancelTarget}
          />
        )}

        {activeTab === "bookings" && (
          <BookingsTab
            appointments={appointments}
            isLoading={isLoading}
            onRefresh={() => user && fetchDashboardData(user)}
            onSelectTicket={setSelectedTicket}
            onCancelTarget={setCancelTarget}
          />
        )}

        {activeTab === "services" && <ServicesTab services={services} />}

        {activeTab === "profile" && (
          <ProfileTab
            user={user}
            memberTier={memberTier}
            onSaveProfile={handleSaveProfile}
          />
        )}
      </main>

      <DashboardModals
        selectedTicket={selectedTicket}
        onCloseTicket={() => setSelectedTicket(null)}
        cancelTarget={cancelTarget}
        onCloseCancel={() => setCancelTarget(null)}
        onConfirmCancel={handleCancelAppointment}
        isCancelling={isCancelling}
        showLogoutDialog={showLogoutDialog}
        onCloseLogout={setShowLogoutDialog}
        onConfirmLogout={handleLogout}
        userName={user?.name}
      />
    </div>
  );
};

export default CustomerDashboardPage;
