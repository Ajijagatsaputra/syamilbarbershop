import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

import { Service } from "../types";

type Props = {
  open: boolean;
  service: Service | null;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteServiceModal({
  open,
  service,
  onClose,
  onConfirm,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/40 rounded-2xl bg-card shadow-elegant p-6 text-xs">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2.5 text-lg font-bold text-rose-500">
            <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center shrink-0">
              <Trash2 className="h-5 w-5 text-rose-500" />
            </div>
            Hapus Layanan
          </DialogTitle>
        </DialogHeader>

        <p className="text-xs text-muted-foreground my-3">
          Apakah Anda yakin ingin menghapus layanan{" "}
          <span className="font-semibold text-foreground">
            "{service?.name}"
          </span>
          ? Tindakan ini tidak dapat dibatalkan.
        </p>

        <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-border/20">
          <Button
            variant="outline"
            onClick={onClose}
            className="rounded-xl text-xs border-border/40 hover:bg-muted"
          >
            Batal
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white rounded-xl text-xs shadow-md transition duration-200"
          >
            Hapus
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
