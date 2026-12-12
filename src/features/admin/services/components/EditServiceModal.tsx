import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Service, ServiceCategory, ServiceStatus } from "../types";
import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  service: Service | null;
  onClose: () => void;
  onSubmit: (data: Service) => void;
};

export default function EditServiceModal({
  open,
  service,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<Service | null>(null);

  useEffect(() => {
    if (service) setForm(service);
  }, [service]);

  if (!form) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) =>
      prev
        ? {
            ...prev,
            [name]:
              name === "price" || name === "duration" ? Number(value) : value,
          }
        : prev,
    );
  };

  const handleSubmit = () => {
    onSubmit(form);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/40 rounded-2xl bg-card shadow-elegant p-6">
        <DialogHeader className="pb-3 border-b border-border/20">
          <DialogTitle className="text-base font-bold tracking-tight">
            Edit Layanan
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 my-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
              Nama Layanan
            </label>
            <Input
              name="name"
              placeholder="Gentleman's Haircut"
              value={form.name}
              onChange={handleChange}
              className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Harga (Rp)
              </label>
              <Input
                name="price"
                type="number"
                placeholder="50000"
                value={form.price}
                onChange={handleChange}
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                Durasi (Menit)
              </label>
              <Input
                name="duration"
                type="number"
                placeholder="30"
                value={form.duration}
                onChange={handleChange}
                className="bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500 focus-visible:border-amber-500 transition duration-200"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
              Kategori
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-border/40 rounded-xl px-3 py-2 bg-background text-xs outline-none focus:border-amber-500 transition duration-200"
            >
              <option value="Haircut">Haircut</option>
              <option value="Grooming">Grooming</option>
              <option value="Styling">Styling</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-border/40 rounded-xl px-3 py-2 bg-background text-xs outline-none focus:border-amber-500 transition duration-200"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-border/20">
          <Button
            variant="outline"
            onClick={onClose}
            className="rounded-xl text-xs border-border/40 hover:bg-muted"
          >
            Batal
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs shadow-md transition duration-200"
          >
            Perbarui
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
