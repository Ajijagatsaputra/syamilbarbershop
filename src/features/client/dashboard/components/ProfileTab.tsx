import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import { MemberTier, UserProfile } from "../types";

interface ProfileTabProps {
  user: UserProfile | null;
  memberTier: MemberTier;
  onSaveProfile: (updated: { name: string; email: string; phone: string }) => void;
}

export const ProfileTab = ({
  user,
  memberTier,
  onSaveProfile,
}: ProfileTabProps) => {
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="lg:col-span-7 p-6 sm:p-8 bg-zinc-900/90 border-zinc-800/90 rounded-3xl space-y-6">
        <div className="flex items-center gap-4 pb-5 border-b border-zinc-800">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-zinc-950 font-extrabold text-2xl shadow-lg shadow-amber-500/20">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
            <p className="text-xs text-zinc-400">{user?.email}</p>
            <span
              className={`inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${memberTier.badgeBg}`}
            >
              {memberTier.name}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-zinc-300 mb-2">
              Nama Lengkap
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-zinc-300 mb-2">
              Alamat Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-zinc-300 mb-2">
              Nomor WhatsApp (Digunakan saat Booking)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Contoh: 081234567890"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
            <p className="text-[11px] text-zinc-500 mt-1.5">
              Nomor ini otomatis diisi saat Anda membuat reservasi baru.
            </p>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold rounded-xl h-11 px-6"
            >
              Simpan Perubahan Profil
            </Button>
          </div>
        </form>
      </Card>

      {/* Outlet Info Card */}
      <Card className="lg:col-span-5 p-6 sm:p-7 bg-zinc-900/90 border-zinc-800/90 rounded-3xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">
              Informasi Outlet Syamil
            </h3>
            <p className="text-xs text-zinc-400">
              Layanan Pelanggan & Jam Operasional
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-zinc-300 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-800">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              Desa Pagedangan, Kec. Adiwerna, Kabupaten Tegal, Jawa Tengah
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Buka Setiap Hari: 09:00 – 21:00 WIB</span>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>WhatsApp Admin: +62 812-3456-7890</span>
          </div>
        </div>

        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Chat Bantuan Admin via WhatsApp
        </a>
      </Card>
    </div>
  );
};

