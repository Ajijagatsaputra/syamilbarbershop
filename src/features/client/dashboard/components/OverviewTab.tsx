import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sparkles,
  Calendar,
  History,
  Crown,
  Award,
  Scissors,
  Star,
  Wallet,
  Clock,
  Receipt,
  QrCode,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import {
  AppointmentItem,
  DashboardTab,
  MemberTier,
  ServiceItem,
  UserProfile,
  buildWhatsAppLink,
  formatDateIndo,
  formatRupiah,
  getServiceImage,
  getStatusBadge,
} from "../types";

interface OverviewTabProps {
  user: UserProfile | null;
  appointmentsCount: number;
  activeAppointments: AppointmentItem[];
  totalVisits: number;
  loyaltyPoints: number;
  visitsTowardReward: number;
  totalSpent: number;
  memberTier: MemberTier;
  services: ServiceItem[];
  onSwitchTab: (tab: DashboardTab) => void;
  onSelectTicket: (apt: AppointmentItem) => void;
  onCancelTarget: (apt: AppointmentItem) => void;
}

export const OverviewTab = ({
  user,
  appointmentsCount,
  activeAppointments,
  totalVisits,
  loyaltyPoints,
  visitsTowardReward,
  totalSpent,
  memberTier,
  services,
  onSwitchTab,
  onSelectTicket,
  onCancelTarget,
}: OverviewTabProps) => {
  const nextAppointment = activeAppointments[0] || null;

  const kpiCards = [
    {
      label: "Jadwal Aktif",
      value: activeAppointments.length,
      icon: Calendar,
      boxClass: "bg-amber-500/15 border-amber-500/30 text-amber-400",
      valClass: "text-white",
    },
    {
      label: "Total Kunjungan",
      value: `${totalVisits}x`,
      icon: Scissors,
      boxClass: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
      valClass: "text-white",
    },
    {
      label: "Poin Loyalti",
      value: loyaltyPoints,
      icon: Star,
      boxClass: "bg-purple-500/15 border-purple-500/30 text-purple-400",
      valClass: "text-amber-400",
    },
    {
      label: "Total Transaksi",
      value: formatRupiah(totalSpent),
      icon: Wallet,
      boxClass: "bg-sky-500/15 border-sky-500/30 text-sky-400",
      valClass: "text-white text-lg sm:text-xl",
    },
  ];

  return (
    <div className="space-y-7 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome & Privilege Member Card */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-gradient-to-br from-zinc-900 via-zinc-900/95 to-zinc-950 rounded-3xl border border-zinc-800/90 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute -right-12 -top-12 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Selamat Datang di Dashboard Pelanggan
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Halo,{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                {user?.name || "Pelanggan"}
              </span>{" "}
              👋
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl leading-relaxed">
              Pantau jadwal potong rambut Anda, lihat tiket reservasi digital, dan kumpulkan poin member setiap kunjungan di Syamil Barbershop.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-6 mt-4 border-t border-zinc-800/80">
            <Button
              asChild
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold rounded-xl h-11 px-5 shadow-lg shadow-amber-500/20"
            >
              <Link to="/client/booking" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Reservasi Jadwal Baru</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => onSwitchTab("bookings")}
              className="border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 rounded-xl h-11 px-5"
            >
              <History className="w-4 h-4 mr-2 text-amber-400" />
              Lihat Riwayat ({appointmentsCount})
            </Button>
          </div>
        </div>

        {/* Digital Loyalty Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-amber-500/15 via-zinc-900 to-zinc-950 rounded-3xl border border-amber-500/30 p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block mb-1">
                SYAMIL PRIVILEGE CARD
              </span>
              <h3
                className={`text-xl sm:text-2xl font-extrabold bg-gradient-to-r ${memberTier.color} bg-clip-text text-transparent`}
              >
                {memberTier.name}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-zinc-950 shadow-lg shadow-amber-500/30">
              <Crown className="w-6 h-6" />
            </div>
          </div>

          <div className="my-5 bg-zinc-950/75 p-4 rounded-2xl border border-zinc-800/90">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-zinc-300 font-medium">Progres Bonus Member</span>
              <span className="text-amber-400 font-bold">
                {visitsTowardReward} / 5 Kunjungan
              </span>
            </div>
            <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(12, (visitsTowardReward / 5) * 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-400 mt-2">
              🎁 Kumpulkan <strong>{5 - visitsTowardReward} kunjungan lagi</strong> untuk mendapatkan gratis Hair Spa / Pomade Styling!
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
            <span className="font-mono text-zinc-300">
              ID: #MBR-{String(user?.id || 101).padStart(4, "0")}
            </span>
            <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
              <Award className="w-4 h-4" />
              {loyaltyPoints} Poin Aktif
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.label}
              className="p-5 bg-zinc-900/90 border-zinc-800/90 rounded-2xl flex items-center gap-4"
            >
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${kpi.boxClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                  {kpi.label}
                </p>
                <p className={`text-2xl font-extrabold mt-0.5 ${kpi.valClass}`}>
                  {kpi.value}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Next Appointment & Quick Services */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              Jadwal Cukur Anda Berikutnya
            </h2>
            {activeAppointments.length > 1 && (
              <button
                onClick={() => onSwitchTab("bookings")}
                className="text-xs text-amber-400 hover:underline font-semibold"
              >
                Lihat Semua ({activeAppointments.length})
              </button>
            )}
          </div>

          {nextAppointment ? (
            <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 rounded-3xl border-2 border-amber-500/50 overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-transparent px-6 py-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-amber-400" />
                  <span className="font-mono font-bold text-sm text-amber-400">
                    #SYM-{String(nextAppointment.id).padStart(4, "0")}
                  </span>
                </div>
                {(() => {
                  const badge = getStatusBadge(nextAppointment.status);
                  const BadgeIcon = badge.icon;
                  return (
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.className}`}
                    >
                      <BadgeIcon className="w-3.5 h-3.5" />
                      {badge.label}
                    </span>
                  );
                })()}
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={getServiceImage(
                      nextAppointment.service?.name,
                      nextAppointment.service?.category,
                    )}
                    alt={nextAppointment.service?.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-zinc-700"
                  />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                      {nextAppointment.service?.category || "Grooming"}
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      {nextAppointment.service?.name || "Paket Barbershop"}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Durasi ± {nextAppointment.service?.duration || 45} Menit •{" "}
                      <strong className="text-amber-400">
                        {formatRupiah(
                          nextAppointment.price || nextAppointment.service?.price,
                        )}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-zinc-950/90 border border-zinc-800">
                  <div>
                    <p className="text-[11px] text-zinc-500 uppercase font-semibold">
                      Tanggal Kedatangan
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {formatDateIndo(nextAppointment.date)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500 uppercase font-semibold">
                      Jam Kedatangan
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-amber-400 mt-0.5">
                      Pukul {nextAppointment.time} WIB
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Button
                    onClick={() => onSelectTicket(nextAppointment)}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl h-11 text-xs sm:text-sm"
                  >
                    <QrCode className="w-4 h-4 mr-2" />
                    Lihat E-Ticket
                  </Button>
                  <a
                    href={buildWhatsAppLink(nextAppointment, user?.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Hubungi Admin
                  </a>
                  {nextAppointment.status === "pending" && (
                    <Button
                      variant="outline"
                      onClick={() => onCancelTarget(nextAppointment)}
                      className="border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl h-11 px-4 text-xs sm:text-sm"
                    >
                      Batalkan
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <Card className="p-8 bg-zinc-900/70 border-zinc-800/90 rounded-3xl text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-amber-400">
                <Calendar className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Belum Ada Jadwal Aktif</h3>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mt-1">
                  Saatnya tampil segar dan rapi! Pilih layanan dan atur jadwal kedatangan Anda tanpa perlu mengantre.
                </p>
              </div>
              <Button
                asChild
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold rounded-xl px-6 h-11"
              >
                <Link to="/client/booking">Buat Reservasi Sekarang</Link>
              </Button>
            </Card>
          )}
        </div>

        {/* Quick Re-book Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Pesan Cepat Layanan
            </h2>
            <button
              onClick={() => onSwitchTab("services")}
              className="text-xs text-amber-400 hover:underline font-semibold"
            >
              Semua Layanan
            </button>
          </div>

          <div className="space-y-3">
            {services.slice(0, 3).map((srv) => (
              <div
                key={srv.id}
                className="group p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800/90 hover:border-amber-500/50 transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={getServiceImage(srv.name, srv.category)}
                    alt={srv.name}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0 border border-zinc-700"
                  />
                  <div className="min-w-0">
                    <h4 className="font-bold text-white text-sm sm:text-base truncate group-hover:text-amber-400 transition-colors">
                      {srv.name}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      ⏱️ {srv.duration} Menit •{" "}
                      <span className="text-amber-400 font-bold">
                        {formatRupiah(srv.price)}
                      </span>
                    </p>
                  </div>
                </div>
                <Button
                  asChild
                  size="sm"
                  className="bg-zinc-800 hover:bg-amber-500 text-zinc-200 hover:text-zinc-950 font-bold rounded-xl flex-shrink-0"
                >
                  <Link to={`/client/booking?service=${encodeURIComponent(srv.name)}`}>
                    Pilih
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

