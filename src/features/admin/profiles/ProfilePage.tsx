import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User as UserIcon, Mail, Phone, Shield, Camera } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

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

  const name = user?.name || "Admin Syamil";
  const email = user?.email || "admin@syamil.com";
  const role = user?.role || "admin";

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
          <UserIcon className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">Profil</h1>
          <p className="text-xs text-muted-foreground">
            Lihat dan kelola informasi profil administrator Anda
          </p>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        {/* ================= LEFT - PROFILE CARD ================= */}
        <Card className="p-6 lg:col-span-1 bg-card border-border/40 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center">
          <div className="relative group">
            <Avatar className="w-24 h-24 rounded-2xl shadow border-2 border-border/40 group-hover:border-amber-500/30 transition-colors">
              <AvatarImage
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`}
              />
              <AvatarFallback className="rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white font-bold text-xl uppercase">
                {name.substring(0, 2)}
              </AvatarFallback>
            </Avatar>

            <Button
              size="icon"
              variant="secondary"
              className="absolute -bottom-1.5 -right-1.5 rounded-xl shadow h-8 w-8 border border-border/40 hover:bg-muted transition duration-200"
            >
              <Camera className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>

          <h2 className="mt-4 font-bold text-base leading-tight">{name}</h2>
          <p className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider mt-1.5">
            {role}
          </p>

          <div className="w-full mt-6 space-y-3 text-xs pt-4 border-t border-border/20">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Hak Akses</span>
              <span className="font-semibold uppercase tracking-wider text-foreground">
                {role}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-semibold">
                Aktif
              </span>
            </div>
          </div>
        </Card>

        {/* ================= RIGHT - FORM ================= */}
        <Card className="p-5 md:p-6 lg:col-span-2 bg-card border-border/40 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <h3 className="font-bold text-sm mb-5 pb-3 border-b border-border/20">
            Informasi Pribadi
          </h3>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <UserIcon className="h-3.5 w-3.5" />
                Nama Lengkap
              </label>
              <Input
                value={name}
                readOnly
                disabled
                className="bg-muted/30 border-border/40 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                Email
              </label>
              <Input
                type="email"
                value={email}
                readOnly
                disabled
                className="bg-muted/30 border-border/40 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                Nomor Telepon
              </label>
              <Input
                value={user?.phone || "+62 812 3456 7890"}
                readOnly
                disabled
                className="bg-muted/30 border-border/40 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" />
                Peran (Role)
              </label>
              <Input
                value={role.toUpperCase()}
                disabled
                className="bg-muted/30 border-border/40 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-border/20">
            <Button
              variant="outline"
              disabled
              className="rounded-xl text-xs border-border/40 hover:bg-muted"
            >
              Batal
            </Button>
            <Button
              disabled
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs shadow-md transition duration-200"
            >
              Simpan Perubahan
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
