import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  XCircle,
  MessageCircle,
  CheckCheck,
} from "lucide-react";
import { Appointment, AppointmentStatus } from "../types";

type Props = {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onUpdateStatus?: (id: number, status: AppointmentStatus) => void;
};

export default function ViewAppointmentModal({
  open,
  appointment,
  onClose,
  onUpdateStatus,
}: Props) {
  if (!appointment) return null;

  const waPhone = (appointment.customer?.phone || "")
    .replace(/\D/g, "")
    .replace(/^0/, "62");
  const waMsg = `Halo *${appointment.customer?.name}* 👋,\nReservasi Anda di *Syamil Barbershop* untuk layanan *${appointment.service?.name}* pada tanggal *${appointment.date}* pukul *${appointment.time} WIB* telah kami *KONFIRMASI*. Sampai jumpa di outlet kami! 💈`;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/40 rounded-2xl bg-card shadow-elegant p-6 text-xs">
        <DialogHeader className="pb-3 border-b border-border/20">
          <DialogTitle className="text-base font-bold tracking-tight flex items-center justify-between">
            <span>Detail & Verifikasi Booking #{appointment.id}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3.5 my-4">
          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Nama Pelanggan
            </span>
            <span className="col-span-2 text-foreground font-medium">
              {appointment.customer?.name}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Nomor WhatsApp
            </span>
            <span className="col-span-2 text-foreground font-mono flex items-center justify-between">
              <span>{appointment.customer?.phone}</span>
              {waPhone && (
                <a
                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-emerald-500 hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Chat WA
                </a>
              )}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">Layanan</span>
            <span className="col-span-2 text-amber-500 font-semibold">
              {appointment.service?.name}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Tanggal & Jam
            </span>
            <span className="col-span-2 text-foreground font-medium">
              {appointment.date ? appointment.date.split("T")[0] : ""} •{" "}
              <span className="font-bold text-amber-400">
                {appointment.time} WIB
              </span>
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Metode Bayar
            </span>
            <span className="col-span-2 text-foreground font-bold uppercase">
              {appointment.payment_method || "Cash"}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Total Tagihan
            </span>
            <span className="col-span-2 text-emerald-500 font-bold text-sm">
              Rp {appointment.price?.toLocaleString("id-ID")}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 items-center">
            <span className="text-muted-foreground font-semibold">Status</span>
            <span className="col-span-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold capitalize border ${
                  appointment.status === "confirmed"
                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    : appointment.status === "completed"
                      ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                      : appointment.status === "cancelled"
                        ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
                        : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    appointment.status === "confirmed"
                      ? "bg-emerald-500"
                      : appointment.status === "completed"
                        ? "bg-blue-500"
                        : appointment.status === "cancelled"
                          ? "bg-rose-500"
                          : "bg-amber-500"
                  }`}
                />
                {appointment.status === "pending"
                  ? "Menunggu Verifikasi (Pending)"
                  : appointment.status}
              </span>
            </span>
          </div>
        </div>

        {/* Quick Verification Actions inside Modal */}
        {onUpdateStatus && (
          <div className="pt-3 border-t border-border/20 flex flex-wrap items-center justify-between gap-2">
            {appointment.status === "pending" && (
              <>
                <Button
                  type="button"
                  onClick={() => {
                    onUpdateStatus(appointment.id, "confirmed");
                    onClose();
                  }}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold"
                >
                  <CheckCircle2 className="w-4 h-4 mr-1.5" />
                  Verifikasi & Konfirmasi
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    onUpdateStatus(appointment.id, "cancelled");
                    onClose();
                  }}
                  className="border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-xl text-xs"
                >
                  <XCircle className="w-4 h-4 mr-1.5" />
                  Tolak
                </Button>
              </>
            )}

            {appointment.status === "confirmed" && (
              <Button
                type="button"
                onClick={() => {
                  onUpdateStatus(appointment.id, "completed");
                  onClose();
                }}
                className="flex-1 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold"
              >
                <CheckCheck className="w-4 h-4 mr-1.5" />
                Tandai Selesai Cukur
              </Button>
            )}

            <Button
              type="button"
              onClick={onClose}
              className="rounded-xl text-xs bg-muted hover:bg-muted/80 text-foreground border border-border/40"
            >
              Tutup
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
