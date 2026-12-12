import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  RefreshCw,
  Search,
  History,
  Calendar,
  Clock,
  QrCode,
} from "lucide-react";
import {
  AppointmentItem,
  formatDateIndo,
  formatRupiah,
  getServiceImage,
  getStatusBadge,
} from "../types";

interface BookingsTabProps {
  appointments: AppointmentItem[];
  isLoading: boolean;
  onRefresh: () => void;
  onSelectTicket: (apt: AppointmentItem) => void;
  onCancelTarget: (apt: AppointmentItem) => void;
}

const STATUS_TABS = [
  { id: "all", label: "Semua" },
  { id: "pending", label: "Menunggu" },
  { id: "confirmed", label: "Dikonfirmasi" },
  { id: "completed", label: "Selesai" },
  { id: "cancelled", label: "Dibatalkan" },
];

export const BookingsTab = ({
  appointments,
  isLoading,
  onRefresh,
  onSelectTicket,
  onCancelTarget,
}: BookingsTabProps) => {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredBookings = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesStatus =
        statusFilter === "all" || apt.status === statusFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        (apt.service?.name || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        String(apt.date).includes(searchQuery) ||
        `SYM-${String(apt.id).padStart(4, "0")}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [appointments, statusFilter, searchQuery]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Riwayat & Jadwal Reservasi
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Daftar seluruh janji temu dan riwayat perawatan Anda di Syamil Barbershop
          </p>
        </div>
        <Button
          onClick={onRefresh}
          variant="outline"
          className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-xl w-fit text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-2" />
          Muat Ulang Data
        </Button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-zinc-900/90 p-4 rounded-2xl border border-zinc-800/90">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === tab.id
                  ? "bg-amber-500 text-zinc-950 shadow-sm"
                  : "bg-zinc-950 text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari layanan atau kode #SYM..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Bookings List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-28 rounded-2xl bg-zinc-900/60 border border-zinc-800 animate-pulse"
            />
          ))}
        </div>
      ) : filteredBookings.length === 0 ? (
        <Card className="p-12 bg-zinc-900/70 border-zinc-800 rounded-3xl text-center space-y-4">
          <History className="w-12 h-12 text-zinc-600 mx-auto" />
          <div>
            <h3 className="text-lg font-bold text-white">
              Belum Ada Data Reservasi
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Anda belum memiliki riwayat booking pada filter ini.
            </p>
          </div>
          <Button
            asChild
            className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl"
          >
            <Link to="/client/booking">Booking Sekarang</Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((apt) => {
            const badge = getStatusBadge(apt.status);
            const BadgeIcon = badge.icon;
            const code = `SYM-${String(apt.id).padStart(4, "0")}`;

            return (
              <div
                key={apt.id}
                className="bg-zinc-900/90 hover:bg-zinc-900 rounded-2xl border border-zinc-800/90 hover:border-amber-500/30 p-5 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <img
                    src={getServiceImage(apt.service?.name, apt.service?.category)}
                    alt={apt.service?.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-zinc-700 flex-shrink-0"
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
                        #{code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.className}`}
                      >
                        <BadgeIcon className="w-3 h-3" />
                        {badge.label}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {apt.service?.name || "Layanan Barbershop"}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-amber-400" />
                        {formatDateIndo(apt.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-200">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        {apt.time} WIB
                      </span>
                      {apt.payment_method && (
                        <span className="uppercase text-[11px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                          {apt.payment_method}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-zinc-800/80">
                  <div className="text-left lg:text-right">
                    <span className="text-[11px] text-zinc-500 block">
                      Total Biaya
                    </span>
                    <span className="text-lg font-extrabold text-amber-400">
                      {formatRupiah(apt.price || apt.service?.price)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onSelectTicket(apt)}
                      className="border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-zinc-200 rounded-xl text-xs"
                    >
                      <QrCode className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                      E-Ticket
                    </Button>

                    {(apt.status === "completed" || apt.status === "cancelled") && (
                      <Button
                        asChild
                        size="sm"
                        className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl text-xs"
                      >
                        <Link
                          to={`/client/booking?service=${encodeURIComponent(apt.service?.name || "")}`}
                        >
                          Pesan Lagi
                        </Link>
                      </Button>
                    )}

                    {apt.status === "pending" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onCancelTarget(apt)}
                        className="border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl text-xs"
                      >
                        Batalkan
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

