import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import haircutImg from "@/assets/service-haircut.jpg";
import beardImg from "@/assets/service-beard.jpg";
import stylingImg from "@/assets/service-styling.jpg";

export type DashboardTab = "overview" | "bookings" | "services" | "profile";

export interface UserProfile {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  role?: string;
}

export interface AppointmentItem {
  id: number;
  customer_id: number;
  service_id: number;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  payment_method: string;
  price: number;
  createdAt?: string;
  customer?: {
    id: number;
    name: string;
    phone: string;
    email?: string;
  };
  service?: {
    id: number;
    name: string;
    price: number;
    duration: number;
    category: string;
  };
}

export interface ServiceItem {
  id: number;
  name: string;
  price: number;
  duration: number;
  category: string;
  status?: string;
}

export interface MemberTier {
  name: string;
  color: string;
  badgeBg: string;
}

export const formatRupiah = (amount?: number) => {
  if (amount === undefined || amount === null) return "Rp 0";
  return `Rp ${Number(amount).toLocaleString("id-ID")}`;
};

export const formatDateIndo = (dateStr?: string) => {
  if (!dateStr) return "-";
  try {
    const clean = dateStr.split("T")[0];
    const [year, month, day] = clean.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
};

export const normalizePhone = (phone?: string) => {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("62") ? "0" + digits.slice(2) : digits;
};

export const getServiceImage = (name?: string, category?: string) => {
  const n = (name || "").toLowerCase();
  const c = (category || "").toLowerCase();
  if (n.includes("beard") || n.includes("shave") || c === "grooming") return beardImg;
  if (n.includes("styling") || c === "styling") return stylingImg;
  return haircutImg;
};

export const getStatusBadge = (status: AppointmentItem["status"]) => {
  switch (status) {
    case "confirmed":
      return {
        label: "Dikonfirmasi",
        className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
        icon: CheckCircle2,
      };
    case "completed":
      return {
        label: "Selesai",
        className: "bg-sky-500/15 text-sky-400 border-sky-500/30",
        icon: CheckCircle2,
      };
    case "cancelled":
      return {
        label: "Dibatalkan",
        className: "bg-rose-500/15 text-rose-400 border-rose-500/30",
        icon: XCircle,
      };
    default:
      return {
        label: "Menunggu Konfirmasi",
        className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
        icon: AlertCircle,
      };
  }
};

export const buildWhatsAppLink = (apt: AppointmentItem, fallbackName?: string) => {
  const code = `SYM-${String(apt.id).padStart(4, "0")}`;
  const msg = `Halo Admin *Syamil Barbershop* 👋\nSaya ingin konfirmasi jadwal booking saya:\n\n📋 *Kode Booking:* #${code}\n💈 *Layanan:* ${apt.service?.name || "-"}\n📅 *Tanggal:* ${formatDateIndo(apt.date)}\n⏰ *Jam:* ${apt.time} WIB\n👤 *Nama:* ${apt.customer?.name || fallbackName || "-"}\n💰 *Total:* ${formatRupiah(apt.price || apt.service?.price)}\n\nTerima kasih!`;
  return `https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`;
};

