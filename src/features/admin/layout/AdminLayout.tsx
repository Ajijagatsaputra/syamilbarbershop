import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Home,
  LogOut,
  Bell,
  User as UserIcon,
  ChevronDown,
  Settings,
  Check,
} from "lucide-react";
import AdminSidebar from "./AdminSidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const AdminLayout = () => {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("admin-theme") !== "light");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("light", !darkMode);
    localStorage.setItem("admin-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const handleThemeChange = (event: Event) => {
      setDarkMode((event as CustomEvent<boolean>).detail);
    };
    window.addEventListener("admin-theme-change", handleThemeChange);
    return () => window.removeEventListener("admin-theme-change", handleThemeChange);
  }, []);

  useEffect(() => {
    const userJson = localStorage.getItem("user");
    if (userJson) {
      try {
        setUser(JSON.parse(userJson));
      } catch (e) {
        console.error("Error parsing user data:", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setShowLogoutDialog(false);
    navigate("/auth/login");
  };

  const name = user?.name || "Admin Syamil";
  const email = user?.email || "admin@syamil.com";
  const role = user?.role || "admin";

  const mockNotifications = [
    {
      id: 1,
      text: "Ahmad Rizki membuat janji temu baru",
      time: "5 menit yang lalu",
      unread: true,
    },
    {
      id: 2,
      text: "Budi Santoso membatalkan janji temu",
      time: "1 jam yang lalu",
      unread: true,
    },
    {
      id: 3,
      text: "Layanan Haircut berhasil diperbarui",
      time: "2 jam yang lalu",
      unread: true,
    },
    {
      id: 4,
      text: "Laporan bulanan siap diunduh",
      time: "1 hari yang lalu",
      unread: false,
    },
  ];

  // Map route to breadcrumb label
  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path.includes("/admin/dashboard")) return "Dashboard Overview";
    if (path.includes("/admin/appointments")) return "Appointments";
    if (path.includes("/admin/customers")) return "Customers Directory";
    if (path.includes("/admin/services")) return "Services Catalog";
    if (path.includes("/admin/analytics")) return "Performance Analytics";
    if (path.includes("/admin/settings")) return "System Settings";
    if (path.includes("/admin/profile")) return "My Profile";
    return "Admin Panel";
  };

  return (
    <SidebarProvider>
      <div className={`min-h-screen flex w-full bg-background text-foreground font-sans ${darkMode ? "" : "light"}`}>
        {/* SIDEBAR */}
        <AdminSidebar onLogout={() => setShowLogoutDialog(true)} />

        {/* MAIN */}
        <div className="flex-1 flex flex-col min-w-0 bg-background">
          {/* HEADER */}
          <header className="bg-card/70 backdrop-blur-md border-b border-border/40 sticky top-0 z-40 transition-all duration-200">
            <div className="px-4 py-3 md:px-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SidebarTrigger className="hover:bg-muted transition-colors rounded-lg h-9 w-9" />
                <div className="h-4 w-px bg-border/40 hidden md:block" />
                <div className="hidden md:block">
                  <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">
                    {getBreadcrumb()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-4">
                {/* Home shortcut */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate("/")}
                  className="hover:bg-muted transition-colors rounded-lg h-9 w-9"
                  title="Lihat Website Utama"
                >
                  <Home className="h-[18px] w-[18px]" />
                </Button>

                {/* Notifications Dropdown */}
                <DropdownMenu
                  onOpenChange={(open) => {
                    if (open) setUnreadNotifications(0);
                  }}
                >
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="relative hover:bg-muted transition-colors rounded-lg h-9 w-9"
                    >
                      <Bell className="h-[18px] w-[18px]" />
                      {unreadNotifications > 0 && (
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-card animate-pulse-glow" />
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-80 border-border/40 rounded-xl bg-card/95 backdrop-blur shadow-elegant p-2"
                  >
                    <DropdownMenuLabel className="px-3 py-2 flex items-center justify-between">
                      <span className="font-bold text-sm font-sans">
                        Notifikasi
                      </span>
                      {unreadNotifications > 0 && (
                        <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full font-medium">
                          {unreadNotifications} Baru
                        </span>
                      )}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-border/40" />
                    <div className="max-h-80 overflow-y-auto space-y-1 py-1">
                      {mockNotifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-3 rounded-lg flex flex-col gap-1 transition-colors text-xs cursor-pointer ${
                            notif.unread
                              ? "bg-amber-500/5 hover:bg-amber-500/10"
                              : "hover:bg-muted/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-medium text-foreground leading-snug">
                              {notif.text}
                            </p>
                            {notif.unread && (
                              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mt-1" />
                            )}
                          </div>
                          <span className="text-[10px] text-muted-foreground">
                            {notif.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Vertical Divider */}
                <div className="h-5 w-px bg-border/40" />

                {/* Profile Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 p-1.5 hover:bg-muted/50 rounded-xl transition duration-200 outline-none group text-left">
                      <Avatar className="w-8 h-8 rounded-lg shadow border border-border/40 group-hover:border-amber-500/30 transition-colors">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`}
                        />
                        <AvatarFallback className="rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-white font-bold text-xs uppercase">
                          {name.substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="hidden lg:block">
                        <p className="text-xs font-semibold leading-none group-hover:text-amber-500 transition-colors">
                          {name}
                        </p>
                        <p className="text-[10px] text-muted-foreground leading-none uppercase mt-0.5">
                          {role}
                        </p>
                      </div>
                      <ChevronDown className="h-3 w-3 text-muted-foreground group-hover:text-foreground transition-colors hidden sm:block" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 border-border/40 rounded-xl bg-card/95 backdrop-blur shadow-elegant p-1.5"
                  >
                    <DropdownMenuLabel className="px-2.5 py-2">
                      <p className="text-xs font-bold leading-none">{name}</p>
                      <p className="text-[10px] text-muted-foreground mt-1 truncate">
                        {email}
                      </p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-border/40" />
                    <DropdownMenuItem
                      onClick={() => navigate("/admin/profile")}
                      className="rounded-lg cursor-pointer px-2.5 py-2 text-xs focus:bg-amber-500/10 focus:text-amber-500"
                    >
                      <UserIcon className="h-4 w-4 mr-2.5 text-muted-foreground group-hover:text-amber-500" />
                      Profil Saya
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => navigate("/admin/settings")}
                      className="rounded-lg cursor-pointer px-2.5 py-2 text-xs focus:bg-amber-500/10 focus:text-amber-500"
                    >
                      <Settings className="h-4 w-4 mr-2.5 text-muted-foreground" />
                      Pengaturan
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-border/40" />
                    <DropdownMenuItem
                      onClick={() => setShowLogoutDialog(true)}
                      className="rounded-lg cursor-pointer px-2.5 py-2 text-xs text-rose-500 focus:bg-rose-500/10 focus:text-rose-500"
                    >
                      <LogOut className="h-4 w-4 mr-2.5" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          {/* CONTENT */}
          <main className="flex-1 overflow-y-auto w-full">
            <div className="max-w-[1600px] mx-auto px-4 py-4 md:px-6 md:py-6 space-y-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      {/* LOGOUT DIALOG */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent className="sm:max-w-md border-border/40 rounded-2xl bg-card shadow-elegant">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5 text-lg font-bold">
              <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center shrink-0">
                <LogOut className="h-5 w-5 text-rose-500" />
              </div>
              Konfirmasi Logout
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground pt-2">
              Apakah Anda yakin ingin keluar dari dashboard admin? Sesi Anda
              akan berakhir.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 sm:gap-0 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowLogoutDialog(false)}
              className="rounded-xl border-border/40 hover:bg-muted text-xs transition duration-200"
            >
              Batal
            </Button>
            <Button
              onClick={handleLogout}
              className="bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white rounded-xl text-xs shadow-md transition duration-200"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Ya, Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default AdminLayout;
