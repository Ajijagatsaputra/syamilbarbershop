import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Phone,
  CreditCard,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Copy,
  Home,
  Scissors,
  ShieldCheck,
  MessageCircle,
  Info,
  Wallet,
  Building2,
  QrCode,
  Tag,
  CalendarDays,
  Check,
  Wand2,
  FileText,
  Receipt,
  Sun,
  Sunset,
  Moon,
  Star,
  Flame,
  CircleAlert,
  X,
} from "lucide-react";
import api from "@/services/api";
import { toast } from "sonner";
import haircutImg from "@/assets/service-haircut.jpg";
import beardImg from "@/assets/service-beard.jpg";
import stylingImg from "@/assets/service-styling.jpg";

interface ServiceItem {
  id: number;
  name: string;
  price: number;
  duration: number | string;
  category?: string;
  status?: string;
  description?: string;
}

const TIME_SLOTS_GROUPED = [
  {
    label: "Pagi",
    icon: Sun,
    slots: ["09:00", "10:00", "11:00"],
  },
  {
    label: "Siang & Sore",
    icon: Sunset,
    slots: ["13:00", "14:00", "15:00", "16:00", "17:00"],
  },
  {
    label: "Malam",
    icon: Moon,
    slots: ["19:00", "20:00"],
  },
];

const QUICK_NOTES = [
  "Konsultasi model di tempat",
  "Fade tipis & rapi",
  "Potong rapi standar kantor",
  "Rapikan bagian samping saja",
];

const PAYMENT_METHODS = [
  {
    id: "qris",
    name: "QRIS Instan",
    category: "Rekomendasi • Semua Aplikasi",
    badge: "Instan",
    color: "from-amber-500 to-orange-500",
    iconType: "qris",
    qrCode: true,
    description: "Scan menggunakan GoPay, OVO, DANA, ShopeePay, atau Mobile Banking",
  },
  {
    id: "dana",
    name: "DANA",
    category: "E-Wallet",
    badge: "Populer",
    color: "from-sky-500 to-blue-600",
    iconType: "wallet",
    account: "0812-3456-7890",
    accountName: "Syamil Barbershop",
    description: "Transfer saldo antar akun DANA atau via nomor HP",
  },
  {
    id: "gopay",
    name: "GoPay",
    category: "E-Wallet",
    color: "from-emerald-500 to-teal-600",
    iconType: "wallet",
    account: "0812-3456-7890",
    accountName: "Syamil Barbershop",
    description: "Transfer instan melalui aplikasi Gojek / GoPay",
  },
  {
    id: "ovo",
    name: "OVO",
    category: "E-Wallet",
    color: "from-purple-500 to-indigo-600",
    iconType: "wallet",
    account: "0812-3456-7890",
    accountName: "Syamil Barbershop",
    description: "Transfer ke nomor terdaftar melalui aplikasi OVO",
  },
  {
    id: "transfer",
    name: "Bank BCA",
    category: "Transfer Bank",
    color: "from-blue-600 to-indigo-700",
    iconType: "bank",
    account: "1234567890",
    accountName: "PT Syamil Barbershop Elite",
    description: "Transfer melalui BCA Mobile, myBCA, atau ATM Bersama",
  },
];

const formatRupiah = (amount?: number) => {
  if (amount === undefined || amount === null) return "Rp 0";
  return `Rp ${Number(amount).toLocaleString("id-ID")}`;
};

const formatDateIndo = (dateStr: string) => {
  if (!dateStr) return "-";
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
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

const showBookingToast = (
  type: "success" | "error",
  title: string,
  description: string,
) => {
  const isSuccess = type === "success";
  const StatusIcon = isSuccess ? CheckCircle2 : CircleAlert;

  toast.custom(
    (id) => (
      <div
        role={isSuccess ? "status" : "alert"}
        className={`relative w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-2xl border bg-[#171615] p-4 text-left text-white shadow-[0_18px_60px_rgba(0,0,0,0.5)] ${
          isSuccess ? "border-emerald-400/25" : "border-rose-400/25"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
            isSuccess ? "via-emerald-400" : "via-rose-400"
          } to-transparent`}
        />
        <div className="flex items-start gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${
              isSuccess
                ? "bg-emerald-400/10 ring-emerald-400/20"
                : "bg-rose-400/10 ring-rose-400/20"
            }`}
          >
            <StatusIcon
              className={`h-6 w-6 ${
                isSuccess ? "text-emerald-400" : "text-rose-400"
              }`}
            />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-sm font-semibold tracking-wide">{title}</p>
            <p className="mt-1 break-words text-sm text-zinc-300">
              {description}
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => toast.dismiss(id)}
            className="rounded-lg p-1 text-zinc-500 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    ),
    { duration: 4000, position: "top-center" },
  );
};

const getServiceDescription = (service: ServiceItem) => {
  if (service.description) return service.description;
  const nameLower = service.name.toLowerCase();
  if (nameLower.includes("kid")) {
    return "Potongan rambut rapi & nyaman khusus untuk anak-anak dengan barber ramah.";
  }
  if (nameLower.includes("beard") || nameLower.includes("shave")) {
    return "Perawatan, perapian jenggot & kumis dengan handuk hangat serta pisau cukur steril.";
  }
  if (nameLower.includes("styling")) {
    return "Penataan gaya rambut modern menggunakan pomade/clay premium sesuai bentuk wajah.";
  }
  return "Potongan rambut presisi, cuci rambut menyegarkan, pijat kepala ringan & styling.";
};

const getServiceVisualMeta = (service: ServiceItem, index: number) => {
  const nameLower = service.name.toLowerCase();
  const catLower = (service.category || "").toLowerCase();

  if (
    nameLower.includes("beard") ||
    nameLower.includes("shave") ||
    catLower === "grooming"
  ) {
    return {
      image: beardImg,
      badge: "GROOMING CARE",
      isPopular: false,
      rating: "4.9",
      perks: [
        "Hot Towel Relaxation",
        "Precision Beard Trim",
        "Sterile Razor Shave",
        "Soothing Aftershave",
      ],
    };
  }

  if (nameLower.includes("styling") || catLower === "styling") {
    return {
      image: stylingImg,
      badge: "QUICK STYLE",
      isPopular: false,
      rating: "4.8",
      perks: [
        "Refreshing Hair Wash",
        "Blow Dry & Volume",
        "Premium Clay / Pomade",
        "Hair Vitamin Spray",
      ],
    };
  }

  if (nameLower.includes("kid")) {
    return {
      image: haircutImg,
      badge: "KIDS FRIENDLY",
      isPopular: false,
      rating: "4.9",
      perks: [
        "Sabar & Ramah Anak",
        "Potongan Rapi Sekolah",
        "Hair Wash Ringan",
        "Styling Natural",
      ],
    };
  }

  return {
    image: haircutImg,
    badge: index === 0 ? "TERPOPULER" : "SIGNATURE CUT",
    isPopular: index === 0,
    rating: "5.0",
    perks: [
      "Precision Haircut",
      "Hair Wash & Scalp Massage",
      "Hot Towel Penyegar",
      "Premium Styling & Tonic",
    ],
  };
};

const FormBookingPage = () => {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoadingServices, setIsLoadingServices] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const [formData, setFormData] = useState({
    service: "" as string | number,
    date: "",
    time: "",
    name: "",
    phone: "",
    notes: "",
    payment: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedText, setCopiedText] = useState("");
  const [createdBookingId, setCreatedBookingId] = useState<number | null>(null);

  // Generate next 7 days for quick date selection
  const upcomingDays = useMemo(() => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      const iso = `${yyyy}-${mm}-${dd}`;

      const dayLabel =
        i === 0
          ? "Hari Ini"
          : i === 1
            ? "Besok"
            : d.toLocaleDateString("id-ID", { weekday: "short" });

      const monthShort = d.toLocaleDateString("id-ID", { month: "short" });

      days.push({
        iso,
        dayLabel,
        dateNum: d.getDate(),
        monthShort,
      });
    }
    return days;
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userJson = localStorage.getItem("user");

    if (!token) {
      window.location.href = "/auth/login";
      return;
    }

    // Default date to today for faster booking
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const defaultDate = `${yyyy}-${mm}-${dd}`;

    let initialName = "";
    let initialPhone = "";

    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        initialName = user.name || "";
        initialPhone = user.phone || "";
      } catch (e) {
        console.error("Error parsing user data", e);
      }
    }

    setFormData((prev) => ({
      ...prev,
      date: prev.date || defaultDate,
      name: initialName || prev.name,
      phone: initialPhone || prev.phone,
    }));

    setIsLoadingServices(true);
    api
      .get("/services")
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        const activeServices = data.filter(
          (s: ServiceItem) => !s.status || s.status === "active",
        );
        const list = activeServices.length > 0 ? activeServices : data;
        setServices(list);

        // Pre-select service if passed via URL query param (?service= or ?plan=)
        const params = new URLSearchParams(window.location.search);
        const queryTarget = (
          params.get("service") ||
          params.get("plan") ||
          ""
        ).toLowerCase();
        if (queryTarget && list.length > 0) {
          const matched = list.find(
            (s: ServiceItem) =>
              s.name.toLowerCase().includes(queryTarget) ||
              queryTarget.includes(s.name.toLowerCase().split(" ")[0]),
          );
          if (matched) {
            setFormData((prev) => ({ ...prev, service: matched.id }));
          }
        }
      })
      .catch((error) => {
        console.error("Error fetching services:", error);
        showBookingToast(
          "error",
          "Layanan belum tersedia",
          "Gagal memuat daftar layanan. Silakan coba muat ulang halaman.",
        );
      })
      .finally(() => {
        setIsLoadingServices(false);
      });
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>(["Semua"]);
    services.forEach((s) => {
      if (s.category) cats.add(s.category);
    });
    return Array.from(cats);
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === "Semua") return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  const selectedService = useMemo(
    () =>
      services.find(
        (s) => s.id === Number(formData.service) || s.id === formData.service,
      ),
    [services, formData.service],
  );

  const selectedPayment = useMemo(
    () => PAYMENT_METHODS.find((p) => p.id === formData.payment),
    [formData.payment],
  );

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.service)
        newErrors.service = "Silakan pilih salah satu layanan terlebih dahulu";
      if (!formData.date)
        newErrors.date = "Silakan pilih tanggal kedatangan Anda";
      if (!formData.time)
        newErrors.time = "Silakan pilih jam kedatangan yang tersedia";
    } else if (currentStep === 2) {
      if (!formData.name.trim()) {
        newErrors.name = "Nama lengkap wajib diisi";
      } else if (formData.name.trim().length < 3) {
        newErrors.name = "Nama minimal 3 karakter";
      }

      if (!formData.phone.trim()) {
        newErrors.phone = "Nomor WhatsApp wajib diisi untuk konfirmasi";
      } else if (
        !/^(\+62|62|0)[0-9]{9,13}$/.test(formData.phone.replace(/[\s-]/g, ""))
      ) {
        newErrors.phone =
          "Format nomor WhatsApp tidak valid (contoh: 081234567890)";
      }
    } else if (currentStep === 3) {
      if (!formData.payment)
        newErrors.payment = "Silakan pilih metode pembayaran";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const firstError = Object.values(newErrors)[0];
      showBookingToast("error", "Periksa data booking", firstError);
    }
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStepClick = (targetStep: number) => {
    if (step === 4) return;
    if (targetStep < step) {
      setStep(targetStep);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (targetStep === step + 1) {
      handleNext();
    }
  };

  const handleSubmit = () => {
    if (validateStep(3)) {
      setIsProcessing(true);

      const payload = {
        service_id: Number(formData.service),
        customer_name: formData.name.trim(),
        customer_phone: formData.phone.replace(/[\s-]/g, ""),
        date: formData.date,
        time: formData.time,
        payment_method: formData.payment,
      };

      api
        .post("/appointments", payload)
        .then((res) => {
          setIsProcessing(false);
          if (res.data?.id) {
            setCreatedBookingId(res.data.id);
            try {
              const savedRaw = localStorage.getItem("my_booking_ids");
              const savedIds: number[] = savedRaw ? JSON.parse(savedRaw) : [];
              if (!savedIds.includes(res.data.id)) {
                savedIds.push(res.data.id);
                localStorage.setItem(
                  "my_booking_ids",
                  JSON.stringify(savedIds),
                );
              }
            } catch (e) {
              console.error("Failed saving booking id", e);
            }
          }
          setStep(4);
          window.scrollTo({ top: 0, behavior: "smooth" });
          showBookingToast(
            "success",
            "Reservasi berhasil dibuat!",
            "Detail booking Anda siap dilihat. Terima kasih telah memilih Syamil Barbershop.",
          );
        })
        .catch((error) => {
          setIsProcessing(false);
          console.error("Error creating appointment:", error);
          showBookingToast(
            "error",
            "Booking belum berhasil",
            error.response?.data?.error ||
              error.message ||
              "Silakan coba kembali beberapa saat lagi.",
          );
        });
    }
  };

  const updateField = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const copyToClipboard = (text?: string | number) => {
    if (!text) return;
    const str = String(text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str);
      setCopiedText(str);
      showBookingToast(
        "success",
        "Berhasil disalin",
        "Informasi booking telah disalin ke clipboard.",
      );
      setTimeout(() => setCopiedText(""), 2000);
    }
  };

  const getMinDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const goToHome = () => {
    window.location.href = "/";
  };

  const stepsMeta = [
    {
      num: 1,
      title: "Layanan & Jadwal",
      subtitle: "Pilih paket & waktu",
      icon: Scissors,
    },
    {
      num: 2,
      title: "Data Pemesan",
      subtitle: "Informasi kontak Anda",
      icon: User,
    },
    {
      num: 3,
      title: "Pembayaran",
      subtitle: "Konfirmasi & selesai",
      icon: CreditCard,
    },
  ];

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case "Grooming":
        return Sparkles;
      case "Styling":
        return Wand2;
      default:
        return Scissors;
    }
  };

  const formatDuration = (duration: number | string) => {
    if (typeof duration === "number") return `${duration} Menit`;
    if (String(duration).toLowerCase().includes("menit")) return duration;
    return `${duration} Menit`;
  };

  const bookingCode = useMemo(() => {
    if (createdBookingId) {
      return `SYM-${String(createdBookingId).padStart(4, "0")}`;
    }
    return `SYM-${Math.floor(1000 + Math.random() * 9000)}`;
  }, [createdBookingId, step]);

  const whatsappConfirmUrl = useMemo(() => {
    const message = `Halo Admin *Syamil Barbershop* 👋\nSaya ingin konfirmasi reservasi booking:\n\n📋 *Kode Booking:* #${bookingCode}\n💈 *Layanan:* ${selectedService?.name || "-"}\n📅 *Tanggal:* ${formatDateIndo(formData.date)}\n⏰ *Jam:* ${formData.time} WIB\n👤 *Nama:* ${formData.name}\n📱 *No. HP:* ${formData.phone}${formData.notes ? `\n📝 *Catatan:* ${formData.notes}` : ""}\n💳 *Pembayaran:* ${selectedPayment?.name || "-"}\n💰 *Total:* ${formatRupiah(selectedService?.price)}\n\nTerima kasih!`;
    return `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
  }, [
    bookingCode,
    selectedService,
    formData,
    selectedPayment,
  ]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-x-hidden selection:bg-amber-500 selection:text-zinc-950">
      {/* Ambient Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-orange-500/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-xl border-b border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <button
            onClick={goToHome}
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-bold tracking-tight text-white leading-none">
                SYAMIL
              </span>
              <span className="block text-[10px] sm:text-xs text-amber-400 tracking-widest uppercase font-medium mt-0.5">
                Reservasi Online
              </span>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Konfirmasi Instan & Tanpa Antre</span>
            </div>

            <button
              onClick={() => (window.location.href = "/client/dashboard")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30 transition-all text-xs sm:text-sm font-semibold"
            >
              <Calendar className="w-4 h-4" />
              <span>Dashboard Saya</span>
            </button>

            <button
              onClick={goToHome}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-amber-500/30 transition-all text-xs sm:text-sm font-medium group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-amber-400" />
              <span className="hidden sm:inline">Beranda</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Page Heading & Stepper (Hidden on Step 4 Success for clean ticket view) */}
        {step < 4 && (
          <div className="mb-8">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Booking Mudah dalam 3 Langkah
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Atur Jadwal Cukur Anda
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">
                Pilih layanan favorit dan waktu kedatangan tanpa perlu mengantre di tempat
              </p>
            </div>

            {/* Modern Interactive Stepper */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-3xl mx-auto">
              {stepsMeta.map((item) => {
                const Icon = item.icon;
                const isActive = step === item.num;
                const isCompleted = step > item.num;

                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => handleStepClick(item.num)}
                    disabled={item.num > step + 1}
                    className={`relative flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3.5 p-3 sm:p-4 rounded-2xl border text-center sm:text-left transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-transparent border-amber-500 shadow-lg shadow-amber-500/10"
                        : isCompleted
                          ? "bg-zinc-900/90 border-emerald-500/40 hover:border-emerald-500/70 cursor-pointer"
                          : "bg-zinc-900/40 border-zinc-800/80 opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm transition-all ${
                        isActive
                          ? "bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-md shadow-amber-500/30"
                          : isCompleted
                            ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                            : "bg-zinc-800 text-zinc-500"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[10px] uppercase tracking-wider font-semibold ${
                          isActive
                            ? "text-amber-400"
                            : isCompleted
                              ? "text-emerald-400"
                              : "text-zinc-500"
                        }`}
                      >
                        Langkah {item.num}
                      </p>
                      <p
                        className={`text-xs sm:text-sm font-bold truncate ${
                          isActive || isCompleted ? "text-white" : "text-zinc-400"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="hidden md:block text-xs text-zinc-500 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Content Grid: Left = Wizard Step, Right = Sticky Live Summary */}
        {step < 4 ? (
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT COLUMN: Active Form Step */}
            <div className="lg:col-span-8 space-y-6">
              {/* ==================== STEP 1: LAYANAN & JADWAL ==================== */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {/* Card 1: Pilih Layanan */}
                  <div className="bg-zinc-900/90 backdrop-blur-xl rounded-2xl border border-zinc-800/90 p-5 sm:p-7 shadow-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-sm">
                            1
                          </div>
                          <h2 className="text-lg sm:text-xl font-bold text-white">
                            Pilih Layanan Perawatan
                          </h2>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1 ml-10">
                          Klik pada kartu layanan yang ingin Anda pesan
                        </p>
                      </div>

                      {/* Category Filter Pills */}
                      {categories.length > 2 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                          {categories.map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setSelectedCategory(cat)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                                selectedCategory === cat
                                  ? "bg-amber-500 text-zinc-950 shadow-sm shadow-amber-500/30"
                                  : "bg-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-800"
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Services Grid */}
                    {isLoadingServices ? (
                      <div className="grid sm:grid-cols-2 gap-3.5">
                        {[1, 2, 3, 4].map((n) => (
                          <div
                            key={n}
                            className="h-32 rounded-2xl bg-zinc-800/50 border border-zinc-800 animate-pulse p-4 flex flex-col justify-between"
                          >
                            <div className="h-4 w-2/3 bg-zinc-700 rounded" />
                            <div className="h-3 w-full bg-zinc-700/60 rounded" />
                            <div className="h-5 w-1/3 bg-zinc-700 rounded" />
                          </div>
                        ))}
                      </div>
                    ) : filteredServices.length === 0 ? (
                      <div className="text-center py-10 px-4 rounded-2xl bg-zinc-950/50 border border-zinc-800/80">
                        <Scissors className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
                        <p className="text-zinc-300 font-medium text-sm">
                          Belum ada layanan yang tersedia di kategori ini.
                        </p>
                      </div>
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-4">
                        {filteredServices.map((service, index) => {
                          const isSelected =
                            Number(formData.service) === Number(service.id);
                          const CategoryIcon = getCategoryIcon(service.category);
                          const visual = getServiceVisualMeta(service, index);

                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => updateField("service", service.id)}
                              className={`group relative w-full rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                                isSelected
                                  ? "border-amber-500 bg-gradient-to-b from-zinc-900 via-zinc-900 to-amber-950/20 shadow-[0_10px_40px_-10px_rgba(245,158,11,0.3)] ring-2 ring-amber-500/40 -translate-y-0.5"
                                  : "border-zinc-800/90 hover:border-amber-500/40 bg-zinc-950/80 hover:bg-zinc-900/80 hover:-translate-y-0.5"
                              }`}
                            >
                              <div className="w-full">
                                {/* Visual Image Header */}
                                <div className="relative h-36 w-full overflow-hidden">
                                  <img
                                    src={visual.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/20" />

                                  {/* Top Row Badges */}
                                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                                    <span
                                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md shadow-sm ${
                                        visual.isPopular
                                          ? "bg-amber-500 text-zinc-950 border-amber-300"
                                          : "bg-zinc-900/85 text-zinc-200 border-zinc-700/80"
                                      }`}
                                    >
                                      {visual.isPopular && (
                                        <Flame className="w-3 h-3 fill-current" />
                                      )}
                                      {visual.badge}
                                    </span>

                                    <div className="flex items-center gap-1.5">
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-zinc-950/85 text-amber-400 border border-zinc-800 backdrop-blur-md">
                                        <Star className="w-3 h-3 fill-amber-400" />
                                        {visual.rating}
                                      </span>
                                      <div
                                        className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all shadow-md ${
                                          isSelected
                                            ? "bg-amber-500 border-amber-400 text-zinc-950 scale-110"
                                            : "border-zinc-600 bg-zinc-900/85 text-transparent group-hover:border-amber-400/60"
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                      </div>
                                    </div>
                                  </div>

                                  {/* Bottom Image Bar: Category & Duration */}
                                  <div className="absolute bottom-2.5 inset-x-3.5 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                      <div
                                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                                          isSelected
                                            ? "bg-amber-500 text-zinc-950"
                                            : "bg-zinc-900/90 text-amber-400 border border-zinc-700/80"
                                        }`}
                                      >
                                        <CategoryIcon className="w-3.5 h-3.5" />
                                      </div>
                                      {service.category && (
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                                          {service.category}
                                        </span>
                                      )}
                                    </div>

                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-zinc-900/90 text-zinc-300 border border-zinc-800">
                                      <Clock className="w-3 h-3 text-amber-400" />
                                      {formatDuration(service.duration)}
                                    </span>
                                  </div>
                                </div>

                                {/* Card Content Body */}
                                <div className="p-4 sm:p-5">
                                  <h3
                                    className={`font-bold text-base sm:text-lg leading-snug mb-1.5 transition-colors ${
                                      isSelected
                                        ? "text-amber-400"
                                        : "text-white group-hover:text-amber-300"
                                    }`}
                                  >
                                    {service.name}
                                  </h3>
                                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-3.5">
                                    {getServiceDescription(service)}
                                  </p>

                                  {/* Included Perks Checklist */}
                                  <div className="grid grid-cols-2 gap-1.5 pt-3 border-t border-zinc-800/70">
                                    {visual.perks.map((perk, idx) => (
                                      <div
                                        key={idx}
                                        className="flex items-center gap-1.5 text-[11px] text-zinc-300"
                                      >
                                        <div
                                          className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 ${
                                            isSelected
                                              ? "bg-amber-500 text-zinc-950"
                                              : "bg-amber-500/15 text-amber-400"
                                          }`}
                                        >
                                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                                        </div>
                                        <span className="truncate">{perk}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Bottom Price & Action Footer */}
                              <div
                                className={`px-4 py-3 sm:px-5 border-t flex items-center justify-between w-full transition-colors ${
                                  isSelected
                                    ? "bg-amber-500/15 border-amber-500/30"
                                    : "bg-zinc-900/50 border-zinc-800/80 group-hover:bg-zinc-900"
                                }`}
                              >
                                <div>
                                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">
                                    Harga Paket
                                  </span>
                                  <span className="text-base sm:text-lg font-extrabold text-amber-400">
                                    {formatRupiah(service.price)}
                                  </span>
                                </div>

                                <span
                                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                                    isSelected
                                      ? "bg-amber-500 text-zinc-950 shadow-sm shadow-amber-500/30"
                                      : "bg-zinc-800 text-zinc-300 group-hover:bg-amber-500/20 group-hover:text-amber-300"
                                  }`}
                                >
                                  {isSelected ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                                      Terpilih
                                    </>
                                  ) : (
                                    "Pilih Paket"
                                  )}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {errors.service && (
                      <p className="text-red-400 text-xs sm:text-sm mt-3 flex items-center gap-1.5">
                        <Info className="w-4 h-4 flex-shrink-0" />
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Card 2: Pilih Tanggal & Jam Kedatangan */}
                  <div className="bg-zinc-900/90 backdrop-blur-xl rounded-2xl border border-zinc-800/90 p-5 sm:p-7 shadow-xl space-y-6">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-sm">
                          2
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold text-white">
                          Pilih Tanggal & Jam Kedatangan
                        </h2>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-1 ml-10">
                        Pilih hari secara cepat atau tentukan tanggal sesuai keinginan Anda
                      </p>
                    </div>

                    {/* Quick 7-Day Selector */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-200">
                          <CalendarDays className="w-4 h-4 text-amber-400" />
                          Pilih Tanggal
                        </label>
                        {formData.date && (
                          <span className="text-xs text-amber-400 font-medium">
                            {formatDateIndo(formData.date)}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-3">
                        {upcomingDays.map((d) => {
                          const isSelected = formData.date === d.iso;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => updateField("date", d.iso)}
                              className={`py-2.5 px-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                                isSelected
                                  ? "border-amber-500 bg-gradient-to-b from-amber-500 to-orange-500 text-zinc-950 shadow-md shadow-amber-500/20 font-bold"
                                  : "border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 text-zinc-300 hover:bg-zinc-800/50"
                              }`}
                            >
                              <span
                                className={`text-[10px] uppercase tracking-wider ${
                                  isSelected
                                    ? "text-zinc-900 font-bold"
                                    : "text-zinc-400"
                                }`}
                              >
                                {d.dayLabel}
                              </span>
                              <span className="text-base sm:text-lg font-extrabold leading-tight my-0.5">
                                {d.dateNum}
                              </span>
                              <span
                                className={`text-[10px] ${
                                  isSelected ? "text-zinc-900" : "text-zinc-500"
                                }`}
                              >
                                {d.monthShort}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Custom Date Input Fallback */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2">
                        <span className="text-xs text-zinc-400">
                          Ingin tanggal lainnya?
                        </span>
                        <div className="relative flex-1 sm:max-w-xs">
                          <input
                            type="date"
                            min={getMinDate()}
                            value={formData.date}
                            onChange={(e) => updateField("date", e.target.value)}
                            className={`booking-date-input w-full px-3.5 py-2 rounded-xl border bg-zinc-950 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500 transition-all ${
                              errors.date ? "border-red-500" : "border-zinc-800"
                            }`}
                          />
                        </div>
                      </div>
                      {errors.date && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.date}</p>
                      )}
                    </div>

                    {/* Visual Time Slots Grid */}
                    <div className="pt-2 border-t border-zinc-800/80">
                      <div className="flex items-center justify-between mb-3">
                        <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-200">
                          <Clock className="w-4 h-4 text-amber-400" />
                          Pilih Jam Kedatangan (WIB)
                        </label>
                        <span className="text-[11px] text-zinc-400">
                          Buka 09:00 – 21:00
                        </span>
                      </div>

                      <div className="space-y-4">
                        {TIME_SLOTS_GROUPED.map((group) => {
                          const GroupIcon = group.icon;
                          return (
                            <div key={group.label}>
                              <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-2">
                                <GroupIcon className="w-3.5 h-3.5 text-amber-400/80" />
                                <span>{group.label}</span>
                              </div>
                              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                                {group.slots.map((slot) => {
                                  const isSelected = formData.time === slot;
                                  return (
                                    <button
                                      key={slot}
                                      type="button"
                                      onClick={() => updateField("time", slot)}
                                      className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                                        isSelected
                                          ? "border-amber-500 bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/25 scale-[1.02]"
                                          : "border-zinc-800 bg-zinc-950/70 text-zinc-200 hover:border-amber-500/40 hover:bg-zinc-800/60"
                                      }`}
                                    >
                                      <Clock
                                        className={`w-3.5 h-3.5 ${
                                          isSelected
                                            ? "text-zinc-950"
                                            : "text-amber-400"
                                        }`}
                                      />
                                      {slot}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {errors.time && (
                        <p className="text-red-400 text-xs mt-2 flex items-center gap-1.5">
                          <Info className="w-4 h-4 flex-shrink-0" />
                          {errors.time}
                        </p>
                      )}
                    </div>

                    {/* Step 1 Action Button */}
                    <div className="pt-2">
                      <Button
                        type="button"
                        onClick={handleNext}
                        className="w-full h-12 sm:h-14 text-sm sm:text-base font-bold rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 shadow-lg shadow-amber-500/20 group"
                      >
                        <span>Lanjut Isi Data Pemesan</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 2: DATA DIRI ==================== */}
              {step === 2 && (
                <div className="bg-zinc-900/90 backdrop-blur-xl rounded-2xl border border-zinc-800/90 p-5 sm:p-7 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold text-white">
                          Informasi Data Pemesan
                        </h2>
                        <p className="text-xs sm:text-sm text-zinc-400">
                          Pastikan nomor WhatsApp aktif untuk pengiriman bukti reservasi
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {/* Nama Lengkap */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                        Nama Lengkap <span className="text-amber-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          placeholder="Masukkan nama lengkap Anda"
                          className={`w-full pl-11 pr-4 py-3 sm:py-3.5 border rounded-xl bg-zinc-950/90 text-white placeholder-zinc-500 text-sm sm:text-base focus:outline-none focus:border-amber-500 transition-all ${
                            errors.name ? "border-red-500" : "border-zinc-800"
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Nomor WhatsApp */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                        Nomor WhatsApp Aktif{" "}
                        <span className="text-amber-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="Contoh: 081234567890"
                          className={`w-full pl-11 pr-4 py-3 sm:py-3.5 border rounded-xl bg-zinc-950/90 text-white placeholder-zinc-500 text-sm sm:text-base focus:outline-none focus:border-amber-500 transition-all ${
                            errors.phone ? "border-red-500" : "border-zinc-800"
                          }`}
                        />
                      </div>
                      {errors.phone ? (
                        <p className="text-red-400 text-xs mt-1.5">
                          {errors.phone}
                        </p>
                      ) : (
                        <p className="text-[11px] text-zinc-500 mt-1.5">
                          Kami akan mengirimkan pengingat jadwal ke nomor WhatsApp ini.
                        </p>
                      )}
                    </div>

                    {/* Catatan / Request Gaya Rambut (Opsional) */}
                    <div>
                      <label className="flex items-center justify-between text-xs sm:text-sm font-semibold text-zinc-200 mb-2">
                        <span className="flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-amber-400" />
                          Catatan atau Request Gaya (Opsional)
                        </span>
                        <span className="text-[11px] font-normal text-zinc-500">
                          Tidak wajib
                        </span>
                      </label>

                      {/* Quick Note Chips */}
                      <div className="flex flex-wrap gap-2 mb-2.5">
                        {QUICK_NOTES.map((note) => {
                          const isSelected = formData.notes === note;
                          return (
                            <button
                              key={note}
                              type="button"
                              onClick={() =>
                                updateField("notes", isSelected ? "" : note)
                              }
                              className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${
                                isSelected
                                  ? "bg-amber-500/20 border-amber-500 text-amber-300 font-medium"
                                  : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                              }`}
                            >
                              + {note}
                            </button>
                          );
                        })}
                      </div>

                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        placeholder="Tulis catatan tambahan untuk capster/barber kami..."
                        className="w-full px-4 py-3 border border-zinc-800 rounded-xl bg-zinc-950/90 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-500 transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                    <Button
                      type="button"
                      onClick={handleBack}
                      variant="outline"
                      className="sm:w-1/3 h-12 sm:h-14 rounded-xl border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white text-sm sm:text-base"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Kembali
                    </Button>
                    <Button
                      type="button"
                      onClick={handleNext}
                      className="sm:w-2/3 h-12 sm:h-14 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 group"
                    >
                      <span>Lanjut ke Pembayaran</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              )}

              {/* ==================== STEP 3: PEMBAYARAN ==================== */}
              {step === 3 && (
                <div className="bg-zinc-900/90 backdrop-blur-xl rounded-2xl border border-zinc-800/90 p-5 sm:p-7 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold text-white">
                          Pilih Metode Pembayaran
                        </h2>
                        <p className="text-xs sm:text-sm text-zinc-400">
                          Pilih metode pembayaran yang paling mudah bagi Anda
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options List */}
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map((method) => {
                      const isSelected = formData.payment === method.id;
                      const MethodIcon =
                        method.iconType === "qris"
                          ? QrCode
                          : method.iconType === "bank"
                            ? Building2
                            : Wallet;

                      return (
                        <div
                          key={method.id}
                          className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                            isSelected
                              ? "border-amber-500 bg-zinc-950/90 shadow-lg shadow-amber-500/10"
                              : "border-zinc-800 bg-zinc-950/50 hover:border-zinc-700"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => updateField("payment", method.id)}
                            className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div
                                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center text-white shadow-md flex-shrink-0`}
                              >
                                <MethodIcon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-bold text-white text-sm sm:text-base">
                                    {method.name}
                                  </span>
                                  {method.badge && (
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                      {method.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-zinc-400 truncate mt-0.5">
                                  {method.description}
                                </p>
                              </div>
                            </div>

                            <div
                              className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-all ${
                                isSelected
                                  ? "border-amber-500 bg-amber-500 text-zinc-950"
                                  : "border-zinc-700 bg-zinc-900"
                              }`}
                            >
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              )}
                            </div>
                          </button>

                          {/* Expandable Payment Instructions */}
                          {isSelected && (
                            <div className="px-4 pb-5 pt-2 sm:px-5 border-t border-zinc-800/80 bg-zinc-900/60 animate-in slide-in-from-top-2 duration-200">
                              {method.qrCode ? (
                                <div className="flex flex-col sm:flex-row items-center gap-5 py-2">
                                  <div className="bg-white p-3.5 rounded-2xl shadow-lg flex-shrink-0">
                                    <div className="w-40 h-40 bg-zinc-100 rounded-xl border-2 border-dashed border-zinc-300 flex flex-col items-center justify-center p-3 text-center">
                                      <QrCode className="w-16 h-16 text-zinc-800 mb-1.5" />
                                      <span className="text-[11px] font-bold text-zinc-800 tracking-wider">
                                        SYAMIL BARBERSHOP
                                      </span>
                                      <span className="text-[10px] text-zinc-500">
                                        NMID: ID1026008912
                                      </span>
                                    </div>
                                  </div>
                                  <div className="space-y-2.5 text-center sm:text-left">
                                    <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-semibold">
                                      Panduan Pembayaran QRIS
                                    </span>
                                    <ol className="text-xs text-zinc-300 space-y-1.5 list-decimal list-inside">
                                      <li>
                                        Buka aplikasi E-Wallet atau Mobile Banking Anda
                                      </li>
                                      <li>
                                        Pilih menu <strong>Bayar / Scan QRIS</strong>
                                      </li>
                                      <li>
                                        Pastikan nominal pembayaran{" "}
                                        <strong className="text-amber-400">
                                          {formatRupiah(selectedService?.price)}
                                        </strong>
                                      </li>
                                      <li>
                                        Klik tombol <strong>Konfirmasi & Buat Booking</strong> di bawah
                                      </li>
                                    </ol>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-3 pt-2">
                                  <div className="grid sm:grid-cols-2 gap-3">
                                    <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                                      <p className="text-[11px] text-zinc-400 mb-1">
                                        Nomor Rekening / Akun {method.name}
                                      </p>
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="text-white font-mono font-bold text-sm sm:text-base tracking-wide">
                                          {method.account}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            copyToClipboard(method.account)
                                          }
                                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 text-xs font-semibold transition-colors"
                                        >
                                          {copiedText === method.account ? (
                                            <>
                                              <CheckCircle2 className="w-3.5 h-3.5" />
                                              Tersalin
                                            </>
                                          ) : (
                                            <>
                                              <Copy className="w-3.5 h-3.5" />
                                              Salin
                                            </>
                                          )}
                                        </button>
                                      </div>
                                      <p className="text-[11px] text-zinc-500 mt-1">
                                        a.n. {method.accountName}
                                      </p>
                                    </div>

                                    <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                                      <p className="text-[11px] text-zinc-400 mb-1">
                                        Nominal yang Harus Ditransfer
                                      </p>
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="text-amber-400 font-extrabold text-base sm:text-lg">
                                          {formatRupiah(selectedService?.price)}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            copyToClipboard(
                                              selectedService?.price,
                                            )
                                          }
                                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 text-xs font-semibold transition-colors"
                                        >
                                          {copiedText ===
                                          String(selectedService?.price) ? (
                                            <>
                                              <CheckCircle2 className="w-3.5 h-3.5" />
                                              Tersalin
                                            </>
                                          ) : (
                                            <>
                                              <Copy className="w-3.5 h-3.5" />
                                              Salin
                                            </>
                                          )}
                                        </button>
                                      </div>
                                      <p className="text-[11px] text-zinc-500 mt-1">
                                        Bebas biaya admin tambahan
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {errors.payment && (
                      <p className="text-red-400 text-xs sm:text-sm mt-2 flex items-center gap-1.5">
                        <Info className="w-4 h-4 flex-shrink-0" />
                        {errors.payment}
                      </p>
                    )}
                  </div>

                  {/* Navigation & Submit Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                    <Button
                      type="button"
                      onClick={handleBack}
                      variant="outline"
                      className="sm:w-1/3 h-12 sm:h-14 rounded-xl border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white text-sm sm:text-base"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Kembali
                    </Button>
                    <Button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isProcessing}
                      className="sm:w-2/3 h-12 sm:h-14 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 disabled:opacity-50"
                    >
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                          Memproses Reservasi...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Konfirmasi & Buat Booking
                        </span>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Sticky Live Booking Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl">
                {/* Summary Header */}
                <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-transparent p-5 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Receipt className="w-5 h-5 text-amber-400" />
                    <h3 className="font-bold text-white text-base">
                      Ringkasan Reservasi
                    </h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Langkah {step}/3
                  </span>
                </div>

                {/* Summary Body */}
                <div className="p-5 space-y-4">
                  {/* Selected Service */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0 text-amber-400">
                      <Scissors className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                        Layanan Pilihan
                      </p>
                      {selectedService ? (
                        <>
                          <p className="text-sm font-bold text-white mt-0.5">
                            {selectedService.name}
                          </p>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            Durasi ± {formatDuration(selectedService.duration)}
                          </p>
                        </>
                      ) : (
                        <p className="text-xs text-zinc-500 italic mt-0.5">
                          Belum memilih layanan
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Selected Date & Time */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0 text-amber-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                        Jadwal Kedatangan
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {formData.date
                          ? formatDateIndo(formData.date)
                          : "Belum memilih tanggal"}
                      </p>
                      <p className="text-xs text-amber-400 font-medium mt-0.5">
                        {formData.time
                          ? `Pukul ${formData.time} WIB`
                          : "Belum memilih jam"}
                      </p>
                    </div>
                  </div>

                  {/* Customer Info */}
                  {(formData.name || formData.phone) && (
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0 text-amber-400">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                          Data Pemesan
                        </p>
                        <p className="text-sm font-semibold text-white truncate mt-0.5">
                          {formData.name || "-"}
                        </p>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {formData.phone || "-"}
                        </p>
                        {formData.notes && (
                          <p className="text-xs text-zinc-400 italic mt-1 bg-zinc-950/80 px-2.5 py-1.5 rounded-lg border border-zinc-800">
                            "{formData.notes}"
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Selected Payment Method */}
                  {selectedPayment && (
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0 text-amber-400">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                          Metode Pembayaran
                        </p>
                        <p className="text-sm font-semibold text-white mt-0.5">
                          {selectedPayment.name}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Dashed Divider */}
                  <div className="border-t border-dashed border-zinc-800 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-400 font-medium">
                        Estimasi Total Biaya
                      </span>
                      <span className="text-xl sm:text-2xl font-extrabold text-amber-400">
                        {formatRupiah(selectedService?.price || 0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Summary Footer Info */}
                <div className="bg-zinc-950/80 px-5 py-3.5 border-t border-zinc-800/80 flex items-center gap-2.5 text-xs text-zinc-400">
                  <Tag className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>
                    Gratis konsultasi gaya rambut & minuman dingin di tempat.
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ==================== STEP 4: KONFIRMASI SUKSES (E-TICKET) ==================== */
          <div className="max-w-xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl">
              {/* Top Success Banner */}
              <div className="bg-gradient-to-b from-emerald-500/20 via-emerald-500/5 to-transparent p-6 sm:p-8 text-center border-b border-zinc-800/80">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11 text-emerald-400" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                  Reservasi Terjadwal
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Booking Berhasil! 🎉
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 max-w-md mx-auto">
                  Simpan bukti reservasi ini atau kirimkan konfirmasi langsung ke WhatsApp Admin kami.
                </p>
              </div>

              {/* Digital Ticket Details */}
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                      Kode Booking
                    </p>
                    <p className="text-lg font-mono font-extrabold text-amber-400">
                      #{bookingCode}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                      Status
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Menunggu Kedatangan
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-zinc-950/60 p-4 sm:p-5 rounded-2xl border border-zinc-800/80 text-xs sm:text-sm">
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">Layanan</p>
                    <p className="font-bold text-white">
                      {selectedService?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">Durasi</p>
                    <p className="font-semibold text-zinc-200">
                      {selectedService
                        ? formatDuration(selectedService.duration)
                        : "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">Tanggal</p>
                    <p className="font-semibold text-white">
                      {formatDateIndo(formData.date)}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">Waktu</p>
                    <p className="font-bold text-amber-400">
                      {formData.time} WIB
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">Nama Pemesan</p>
                    <p className="font-semibold text-white break-words">
                      {formData.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">WhatsApp</p>
                    <p className="font-semibold text-white break-words">
                      {formData.phone}
                    </p>
                  </div>
                  <div className="col-span-2 pt-3 border-t border-zinc-800 flex items-center justify-between">
                    <div>
                      <p className="text-zinc-500 text-xs">Metode Pembayaran</p>
                      <p className="font-semibold text-white">
                        {selectedPayment?.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-zinc-500 text-xs">Total Biaya</p>
                      <p className="text-lg sm:text-xl font-extrabold text-amber-400">
                        {formatRupiah(selectedService?.price)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-2">
                  <a
                    href={whatsappConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 sm:h-14 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Kirim Konfirmasi ke WhatsApp Admin
                  </a>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <Button
                      type="button"
                      onClick={() => (window.location.href = "/client/dashboard")}
                      className="h-12 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm"
                    >
                      Lihat di Dashboard Saya
                    </Button>

                    <Button
                      type="button"
                      onClick={goToHome}
                      variant="outline"
                      className="h-12 rounded-xl border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white text-sm"
                    >
                      <Home className="w-4 h-4 mr-2" />
                      Ke Halaman Utama
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default FormBookingPage;
