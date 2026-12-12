import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Settings, Moon, Bell, Shield, User } from "lucide-react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("admin-theme") !== "light");

  const handleDarkModeChange = (enabled: boolean) => {
    setDarkMode(enabled);
    localStorage.setItem("admin-theme", enabled ? "dark" : "light");
    window.dispatchEvent(new CustomEvent("admin-theme-change", { detail: enabled }));
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
          <Settings className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">Pengaturan</h1>
          <p className="text-xs text-muted-foreground">
            Kelola preferensi aplikasi dan hak akses keamanan
          </p>
        </div>
      </div>

      {/* GRID */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* ================= GENERAL ================= */}
        <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-border/20">
            <User className="h-5 w-5 text-amber-500" />
            <h2 className="font-semibold text-sm">Umum (General)</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground">
                Nama Aplikasi
              </label>
              <Input
                defaultValue="Syamil Barbershop"
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground">
                Email Administrator
              </label>
              <Input
                type="email"
                defaultValue="admin@syamil.com"
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500"
              />
            </div>

            <Button className="mt-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs shadow-md transition-all duration-200">
              Simpan Perubahan
            </Button>
          </div>
        </Card>

        {/* ================= APPEARANCE ================= */}
        <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-border/20">
            <Moon className="h-5 w-5 text-purple-500" />
            <h2 className="font-semibold text-sm">Tampilan (Appearance)</h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">Mode Gelap (Dark Mode)</p>
                <p className="text-[10px] text-muted-foreground">
                  Ganti ke tema gelap atau terang
                </p>
              </div>
              <Switch checked={darkMode} onCheckedChange={handleDarkModeChange} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">Sidebar Kompak</p>
                <p className="text-[10px] text-muted-foreground">
                  Perkecil lebar menu samping
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* ================= NOTIFICATIONS ================= */}
        <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-border/20">
            <Bell className="h-5 w-5 text-emerald-500" />
            <h2 className="font-semibold text-sm">
              Notifikasi (Notifications)
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">Janji Temu Baru</p>
                <p className="text-[10px] text-muted-foreground">
                  Kirim email saat ada pemesanan masuk
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">Pembatalan Janji Temu</p>
                <p className="text-[10px] text-muted-foreground">
                  Kirim notifikasi untuk jadwal yang dibatalkan
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">Laporan Harian</p>
                <p className="text-[10px] text-muted-foreground">
                  Kirim ringkasan harian setiap sore
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* ================= SECURITY ================= */}
        <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-border/20">
            <Shield className="h-5 w-5 text-rose-500" />
            <h2 className="font-semibold text-sm">Keamanan & Sesi</h2>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full rounded-xl text-xs border-border/40 hover:bg-muted transition duration-200"
            >
              Ganti Kata Sandi
            </Button>

            <Button
              variant="outline"
              className="w-full rounded-xl text-xs border-border/40 text-rose-500 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/20 transition duration-200"
            >
              Keluarkan Semua Sesi
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
