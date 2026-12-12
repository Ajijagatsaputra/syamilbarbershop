import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Customer } from "../types";

type Props = {
  open: boolean;
  customer: Customer | null;
  onClose: () => void;
};

export default function ViewCustomerModal({ open, customer, onClose }: Props) {
  if (!customer) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/40 rounded-2xl bg-card shadow-elegant p-6 text-xs">
        <DialogHeader className="pb-3 border-b border-border/20">
          <DialogTitle className="text-base font-bold tracking-tight">
            Detail Pelanggan
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3.5 my-4">
          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Nama Lengkap
            </span>
            <span className="col-span-2 text-foreground font-medium">
              {customer.name}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">Email</span>
            <span className="col-span-2 text-foreground font-medium">
              {customer.email}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Nomor Telepon
            </span>
            <span className="col-span-2 text-foreground font-mono">
              {customer.phone}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Status Kunjungan
            </span>
            <span className="col-span-2">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase border ${
                  customer.status === "active"
                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    : "bg-muted text-muted-foreground border-border/40"
                }`}
              >
                {customer.status}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Jumlah Kunjungan
            </span>
            <span className="col-span-2 text-foreground font-bold">
              {customer.visits} kali
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Total Belanja
            </span>
            <span className="col-span-2 text-emerald-500 font-bold text-sm">
              Rp {customer.totalSpent.toLocaleString("id-ID")}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5 border-b border-border/10">
            <span className="text-muted-foreground font-semibold">
              Kunjungan Terakhir
            </span>
            <span className="col-span-2 text-foreground font-medium">
              {customer.lastVisit}
            </span>
          </div>

          <div className="grid grid-cols-3 py-1.5">
            <span className="text-muted-foreground font-semibold">
              Terdaftar Sejak
            </span>
            <span className="col-span-2 text-foreground font-medium">
              {customer.createdAt}
            </span>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-border/20">
          <Button
            onClick={onClose}
            className="rounded-xl text-xs bg-muted hover:bg-muted/80 text-foreground border border-border/40"
          >
            Tutup
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
