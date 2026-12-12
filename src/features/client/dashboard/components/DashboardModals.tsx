import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Scissors, QrCode, MessageCircle } from "lucide-react";
import {
  AppointmentItem,
  buildWhatsAppLink,
  formatDateIndo,
  formatRupiah,
} from "../types";

interface DashboardModalsProps {
  selectedTicket: AppointmentItem | null;
  onCloseTicket: () => void;
  cancelTarget: AppointmentItem | null;
  onCloseCancel: () => void;
  onConfirmCancel: () => void;
  isCancelling: boolean;
  showLogoutDialog: boolean;
  onCloseLogout: (open: boolean) => void;
  onConfirmLogout: () => void;
  userName?: string;
}

export const DashboardModals = ({
  selectedTicket,
  onCloseTicket,
  cancelTarget,
  onCloseCancel,
  onConfirmCancel,
  isCancelling,
  showLogoutDialog,
  onCloseLogout,
  onConfirmLogout,
  userName,
}: DashboardModalsProps) => {
  return (
    <>
      {/* E-Ticket Modal */}
      <Dialog
        open={!!selectedTicket}
        onOpenChange={(open) => !open && onCloseTicket()}
      >
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800 text-white rounded-3xl p-0 overflow-hidden">
          {selectedTicket && (
            <div>
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-zinc-950 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest block opacity-80">
                    E-TICKET RESERVASI
                  </span>
                  <h3 className="text-xl font-black">
                    #SYM-{String(selectedTicket.id).padStart(4, "0")}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-zinc-950/15 flex items-center justify-center">
                  <Scissors className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="bg-white p-4 rounded-2xl w-44 h-44 mx-auto flex flex-col items-center justify-center shadow-lg">
                  <QrCode className="w-28 h-28 text-zinc-900" />
                  <span className="text-[10px] font-mono font-bold text-zinc-700 mt-1">
                    SYM-{String(selectedTicket.id).padStart(4, "0")}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Layanan</span>
                    <span className="font-bold text-white">
                      {selectedTicket.service?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Tanggal</span>
                    <span className="font-semibold text-white">
                      {formatDateIndo(selectedTicket.date)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Waktu</span>
                    <span className="font-bold text-amber-400">
                      {selectedTicket.time} WIB
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Pemesan</span>
                    <span className="font-semibold text-white">
                      {selectedTicket.customer?.name || userName}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-zinc-800">
                    <span className="text-zinc-400">Total</span>
                    <span className="font-extrabold text-amber-400">
                      {formatRupiah(
                        selectedTicket.price || selectedTicket.service?.price,
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <a
                    href={buildWhatsAppLink(selectedTicket, userName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Konfirmasi WA
                  </a>
                  <Button
                    variant="outline"
                    onClick={onCloseTicket}
                    className="flex-1 h-11 rounded-xl border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700 text-xs"
                  >
                    Tutup
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Cancel Booking Dialog */}
      <Dialog
        open={!!cancelTarget}
        onOpenChange={(open) => !open && onCloseCancel()}
      >
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800 text-white rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-white">
              Batalkan Jadwal Reservasi?
            </DialogTitle>
            <DialogDescription className="text-zinc-400 text-xs sm:text-sm pt-1">
              Apakah Anda yakin ingin membatalkan jadwal{" "}
              <strong className="text-white">
                {cancelTarget?.service?.name}
              </strong>{" "}
              pada{" "}
              <strong className="text-amber-400">
                {formatDateIndo(cancelTarget?.date)} pukul {cancelTarget?.time}
              </strong>
              ?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 pt-3">
            <Button
              variant="outline"
              onClick={onCloseCancel}
              className="border-zinc-700 bg-zinc-800 text-zinc-200 rounded-xl"
            >
              Kembali
            </Button>
            <Button
              disabled={isCancelling}
              onClick={onConfirmCancel}
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl"
            >
              {isCancelling ? "Membatalkan..." : "Ya, Batalkan Jadwal"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Logout Dialog */}
      <Dialog open={showLogoutDialog} onOpenChange={onCloseLogout}>
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800 text-white rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">
              Keluar dari Akun?
            </DialogTitle>
            <DialogDescription className="text-zinc-400 text-xs sm:text-sm pt-1">
              Anda perlu login kembali untuk mengakses dashboard dan membuat reservasi baru.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 pt-3">
            <Button
              variant="outline"
              onClick={() => onCloseLogout(false)}
              className="border-zinc-700 bg-zinc-800 text-zinc-200 rounded-xl"
            >
              Batal
            </Button>
            <Button
              onClick={onConfirmLogout}
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl"
            >
              Ya, Keluar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

