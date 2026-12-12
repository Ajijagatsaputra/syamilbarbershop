import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/services/api";
import { toast } from "sonner";
import { Appointment } from "../types";

type Props = {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onSuccess?: () => void;
};

type Service = {
  id: number;
  name: string;
  price: number;
  duration: number;
};

export default function EditAppointmentModal({
  open,
  appointment,
  onClose,
  onSuccess,
}: Props) {
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_phone: "",
    service_id: "",
    date: "",
    time: "",
    payment_method: "Cash",
    status: "pending",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      api
        .get("/services")
        .then((res) => {
          setServices(res.data || []);
        })
        .catch((err) => {
          console.error("Error fetching services:", err);
          toast.error("Gagal memuat daftar layanan");
        });
    }
  }, [open]);

  useEffect(() => {
    if (appointment) {
      setFormData({
        customer_name: appointment.customer?.name || "",
        customer_phone: appointment.customer?.phone || "",
        service_id: appointment.service_id?.toString() || "",
        date: appointment.date ? appointment.date.split("T")[0] : "",
        time: appointment.time || "",
        payment_method: appointment.payment_method || "Cash",
        status: appointment.status || "pending",
      });
    }
  }, [appointment, open]);

  if (!appointment) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.customer_phone ||
      !formData.service_id ||
      !formData.date ||
      !formData.time
    ) {
      toast.error("Harap isi semua kolom yang wajib!");
      return;
    }

    setIsSubmitting(true);
    api
      .put(`/appointments/${appointment.id}`, {
        service_id: parseInt(formData.service_id),
        customer_name: formData.customer_name,
        customer_phone: formData.customer_phone,
        date: formData.date,
        time: formData.time,
        payment_method: formData.payment_method,
        status: formData.status,
      })
      .then(() => {
        toast.success("Janji temu berhasil diperbarui!");
        if (onSuccess) onSuccess();
        onClose();
      })
      .catch((err) => {
        console.error("Error updating appointment:", err);
        const errMsg =
          err.response?.data?.error || "Gagal memperbarui janji temu";
        toast.error(errMsg);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/40 rounded-2xl bg-card shadow-elegant p-6">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="pb-3 border-b border-border/20">
            <DialogTitle className="text-base font-bold tracking-tight">
              Edit Janji Temu
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 my-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Nama Pelanggan
              </label>
              <Input
                placeholder="Nama Pelanggan"
                value={formData.customer_name}
                onChange={(e) =>
                  setFormData({ ...formData, customer_name: e.target.value })
                }
                required
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Nomor Telepon
              </label>
              <Input
                placeholder="0812XXXXXXXX"
                value={formData.customer_phone}
                onChange={(e) =>
                  setFormData({ ...formData, customer_phone: e.target.value })
                }
                required
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Layanan
              </label>
              <select
                className="w-full border border-border/40 rounded-xl px-3 py-2 bg-background text-xs outline-none focus:border-amber-500 transition duration-200"
                value={formData.service_id}
                onChange={(e) =>
                  setFormData({ ...formData, service_id: e.target.value })
                }
                required
              >
                {services.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.name} - Rp {svc.price.toLocaleString("id-ID")}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                  Tanggal
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  required
                  className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                  Jam
                </label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  required
                  className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                  Status
                </label>
                <select
                  className="w-full border border-border/40 rounded-xl px-3 py-2 bg-background text-xs outline-none focus:border-amber-500 transition duration-200"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                  Metode Pembayaran
                </label>
                <select
                  className="w-full border border-border/40 rounded-xl px-3 py-2 bg-background text-xs outline-none focus:border-amber-500 transition duration-200"
                  value={formData.payment_method}
                  onChange={(e) =>
                    setFormData({ ...formData, payment_method: e.target.value })
                  }
                >
                  <option value="qris">QRIS</option>
                  <option value="dana">DANA</option>
                  <option value="gopay">GoPay</option>
                  <option value="ovo">OVO</option>
                  <option value="transfer">Transfer Bank BCA</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-border/20">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl text-xs border-border/40 hover:bg-muted"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs shadow-md transition duration-200"
            >
              {isSubmitting ? "Memperbarui..." : "Perbarui"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
