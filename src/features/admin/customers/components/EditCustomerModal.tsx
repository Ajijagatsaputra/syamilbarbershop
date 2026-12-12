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
import { Customer } from "../types";

type Props = {
  open: boolean;
  customer: Customer | null;
  onClose: () => void;
  onSuccess?: () => void;
};

export default function EditCustomerModal({
  open,
  customer,
  onClose,
  onSuccess,
}: Props) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || "",
        email: customer.email || "",
        phone: customer.phone || "",
      });
    }
  }, [customer, open]);

  if (!customer) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast.error("Nama dan nomor telepon wajib diisi!");
      return;
    }

    setIsSubmitting(true);
    api
      .put(`/customers/${customer.id}`, formData)
      .then(() => {
        toast.success("Pelanggan berhasil diperbarui!");
        if (onSuccess) onSuccess();
        onClose();
      })
      .catch((err) => {
        console.error("Error updating customer:", err);
        const errMsg =
          err.response?.data?.error || "Gagal memperbarui pelanggan";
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
              Edit Pelanggan
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 my-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Nama Lengkap
              </label>
              <Input
                placeholder="Ahmad Rizki"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 transition duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Alamat Email
              </label>
              <Input
                type="email"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 transition duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Nomor Telepon
              </label>
              <Input
                placeholder="0812XXXXXXXX"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 transition duration-200"
              />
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
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-xl text-xs shadow-md transition duration-200"
            >
              {isSubmitting ? "Memperbarui..." : "Perbarui"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
