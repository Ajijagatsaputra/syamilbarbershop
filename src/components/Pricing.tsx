import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Check,
  Star,
  Sparkles,
  Crown,
  Zap,
  ArrowRight,
  Clock,
  ShieldCheck,
  Scissors,
  Flame,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import haircutImg from "@/assets/service-haircut.jpg";
import beardImg from "@/assets/service-beard.jpg";
import stylingImg from "@/assets/service-styling.jpg";

const pricingPlans = [
  {
    id: "basic",
    name: "Gentleman Basic",
    subtitle: "Perawatan Rutin & Cepat",
    price: "35.000",
    originalPrice: "45.000",
    duration: "30 Menit",
    rating: "4.8",
    description:
      "Pilihan tepat untuk tampil rapi dan segar setiap minggu dengan presisi barber profesional.",
    image: stylingImg,
    icon: Scissors,
    badge: "HEMAT",
    features: [
      "Classic / Modern Haircut",
      "Refreshing Hair Wash",
      "Aplikasi Hair Tonic & Pomade",
      "Konsultasi Bentuk Wajah",
    ],
    accentClass: "from-zinc-200 via-zinc-100 to-zinc-400",
    badgeClass: "bg-zinc-800/90 text-zinc-200 border-zinc-700",
  },
  {
    id: "premium",
    name: "Executive Premium",
    subtitle: "Pilihan Paling Diminati",
    price: "50.000",
    originalPrice: "65.000",
    duration: "45 Menit",
    rating: "5.0",
    description:
      "Kombinasi potong rambut dan perawatan jenggot lengkap dengan relaksasi maksimal.",
    image: haircutImg,
    icon: Star,
    popular: true,
    badge: "TERPOPULER",
    features: [
      "Premium Precision Haircut",
      "Beard Grooming & Shaving",
      "Hot Towel Relaxation",
      "Hair Wash & Scalp Massage",
      "Premium Clay / Pomade Styling",
      "Gratis Minuman Dingin",
    ],
    accentClass: "from-amber-400 via-yellow-500 to-orange-500",
    badgeClass: "bg-amber-500 text-zinc-950 border-amber-400",
  },
  {
    id: "signature",
    name: "Royal Signature",
    subtitle: "Pengalaman Grooming VIP",
    price: "75.000",
    originalPrice: "95.000",
    duration: "60 Menit",
    rating: "4.9",
    description:
      "Perawatan raja dari ujung rambut hingga wajah untuk penampilan sempurna tanpa kompromi.",
    image: beardImg,
    icon: Crown,
    badge: "VIP TREATMENT",
    features: [
      "Signature Director's Haircut",
      "Full Beard Sculpting & Hot Towel",
      "Hair & Scalp Spa Treatment",
      "Face Acupressure & Masker Wajah",
      "Premium Styling & Hair Vitamin",
      "Gratis Minuman & Snack VIP",
      "Prioritas Antrean Booking",
    ],
    accentClass: "from-amber-300 via-amber-500 to-yellow-600",
    badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  },
];

const Pricing = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({
    threshold: 0.1,
  });
  const { ref: bottomRef, isVisible: bottomVisible } = useScrollAnimation({
    threshold: 0.3,
  });

  return (
    <section
      id="pricing"
      className="py-24 bg-zinc-950 relative overflow-hidden"
    >
      {/* Subtle Luxury Grid & Radial Glow */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container px-4 relative z-10">
        {/* ── Section Header ── */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            headVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border border-amber-500/25 rounded-full text-amber-400 text-xs font-bold tracking-widest uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Investasi Penampilan Terbaik
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-wide mb-4">
            PAKET <span className="animate-shimmer-text">LAYANAN EKSKLUSIF</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Pilih paket perawatan yang dirancang sesuai gaya dan kebutuhan Anda.
            Semua paket ditangani oleh capster berpengalaman dengan peralatan steril.
          </p>
        </div>

        {/* ── Pricing Cards Grid ── */}
        <div
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className="grid lg:grid-cols-3 gap-7 lg:gap-8 max-w-7xl mx-auto items-stretch"
        >
          {pricingPlans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card
                key={plan.id}
                className={`group relative flex flex-col justify-between bg-zinc-900/75 backdrop-blur-xl rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                  plan.popular
                    ? "border-2 border-amber-500 shadow-[0_20px_60px_-15px_rgba(245,158,11,0.3)] lg:-my-3 z-20"
                    : "border border-zinc-800/90 hover:border-amber-500/40 shadow-2xl"
                } ${
                  cardsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-16"
                }`}
                style={{
                  transitionDelay: `${index * 0.12}s`,
                }}
              >
                <div>
                  {/* Visual Image Header Banner */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={plan.image}
                      alt={plan.name}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/70 to-zinc-950/30" />

                    {/* Top Floating Badges */}
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border backdrop-blur-md shadow-lg ${plan.badgeClass}`}
                      >
                        {plan.popular && <Flame className="w-3.5 h-3.5 fill-current" />}
                        {plan.badge}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-950/80 text-zinc-200 border border-zinc-800 backdrop-blur-md">
                          <Clock className="w-3 h-3 text-amber-400" />
                          {plan.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-950/80 text-amber-400 border border-zinc-800 backdrop-blur-md">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {plan.rating}
                        </span>
                      </div>
                    </div>

                    {/* Plan Icon & Title Overlay */}
                    <div className="absolute bottom-3 inset-x-6 flex items-end justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-0.5">
                          {plan.subtitle}
                        </p>
                        <h3 className="text-2xl font-bold text-white tracking-tight">
                          {plan.name}
                        </h3>
                      </div>
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border transition-transform duration-300 group-hover:scale-110 ${
                          plan.popular
                            ? "bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 border-amber-300"
                            : "bg-zinc-800/90 text-amber-400 border-zinc-700"
                        }`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7">
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                      {plan.description}
                    </p>

                    {/* Modern Price Box */}
                    <div
                      className={`p-4 sm:p-5 rounded-2xl border mb-6 relative overflow-hidden ${
                        plan.popular
                          ? "bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-zinc-950 border-amber-500/40"
                          : "bg-zinc-950/70 border-zinc-800/80"
                      }`}
                    >
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-zinc-500 line-through">
                              Rp {plan.originalPrice}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              Harga Spesial
                            </span>
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-sm font-bold text-zinc-400">
                              Rp
                            </span>
                            <span
                              className={`text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r ${plan.accentClass} bg-clip-text text-transparent`}
                            >
                              {plan.price}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] text-zinc-400 font-medium">
                          / kunjungan
                        </span>
                      </div>
                    </div>

                    {/* Features Checklist */}
                    <div className="space-y-3 mb-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                        Termasuk dalam paket:
                      </p>
                      <ul className="space-y-2.5">
                        {plan.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-3 text-sm text-zinc-300 group/item"
                          >
                            <div
                              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover/item:scale-110 ${
                                plan.popular
                                  ? "bg-amber-500 text-zinc-950"
                                  : "bg-zinc-800 text-amber-400 border border-zinc-700"
                              }`}
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                            <span className="group-hover/item:text-white transition-colors">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2">
                  <Button
                    asChild
                    size="lg"
                    className={`w-full h-12 sm:h-13 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 group/btn relative overflow-hidden ${
                      plan.popular
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 shadow-lg shadow-amber-500/25"
                        : "bg-zinc-800 hover:bg-amber-500 text-white hover:text-zinc-950 border border-zinc-700 hover:border-amber-500"
                    }`}
                  >
                    <Link
                      to={`/client/booking?plan=${encodeURIComponent(plan.name)}`}
                      className="flex items-center justify-center gap-2"
                    >
                      <span>Pilih & Booking Paket</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* ── Guarantee & Quick Action Banner ── */}
        <div
          ref={bottomRef as React.RefObject<HTMLDivElement>}
          className={`mt-16 max-w-4xl mx-auto transition-all duration-700 ${
            bottomVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/95 to-zinc-900 border border-zinc-800 hover:border-amber-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 transition-all shadow-xl">
            <div className="flex items-start sm:items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center flex-shrink-0 text-amber-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base sm:text-lg">
                  Bingung menentukan paket atau gaya rambut yang cocok?
                </h4>
                <p className="text-zinc-400 text-xs sm:text-sm mt-1">
                  Setiap layanan sudah termasuk sesi konsultasi gratis bersama capster profesional kami.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto">
              <Link
                to="/client/booking"
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-md shadow-amber-500/20"
              >
                <Zap className="w-4 h-4" />
                Booking Langsung
              </Link>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs sm:text-sm border border-zinc-700 transition-all whitespace-nowrap"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
