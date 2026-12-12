import { Card } from "@/components/ui/card";
import haircutImg from "@/assets/service-haircut.jpg";
import beardImg from "@/assets/service-beard.jpg";
import stylingImg from "@/assets/service-styling.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Clock,
  ArrowRight,
  Scissors,
  Sparkles,
  Wand2,
  Check,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Gentleman's Haircut",
    category: "Haircut",
    price: "Rp 50.000",
    rating: "5.0",
    description:
      "Potongan rambut klasik & modern dengan teknik fade/scissoring presisi tinggi sesuai struktur wajah Anda.",
    image: haircutImg,
    duration: "45 Menit",
    tag: "BESTSELLER",
    tagColor: "bg-amber-500 text-zinc-950 border-amber-400",
    icon: Scissors,
    perks: ["Konsultasi Gaya", "Cuci Rambut", "Pijat Kepala", "Pomade Styling"],
  },
  {
    title: "Beard Trim & Shave",
    category: "Grooming",
    price: "Rp 30.000",
    rating: "4.9",
    description:
      "Perawatan jenggot & kumis lengkap dengan handuk hangat (hot towel), trimming rapi, dan aftershave menyegarkan.",
    image: beardImg,
    duration: "25 Menit",
    tag: "POPULAR",
    tagColor: "bg-zinc-900/90 text-amber-400 border-amber-500/40",
    icon: Sparkles,
    perks: ["Hot Towel Relax", "Razor Shaving", "Beard Shaping", "Aftershave Serum"],
  },
  {
    title: "Premium Hair Styling",
    category: "Styling",
    price: "Rp 25.000",
    rating: "4.9",
    description:
      "Penataan rambut cepat & tahan seharian untuk acara spesial menggunakan produk clay, wax, dan hair tonic terbaik.",
    image: stylingImg,
    duration: "20 Menit",
    tag: "FAVORITE",
    tagColor: "bg-emerald-500/90 text-zinc-950 border-emerald-400",
    icon: Wand2,
    perks: ["Hair Wash", "Blow Dry Sculpting", "Premium Clay/Pomade", "Hair Vitamin"],
  },
];

const ticker = [
  "✦ Gentleman's Haircut",
  "✦ Beard Trim & Shave",
  "✦ Premium Hair Styling",
  "✦ Hot Towel Treatment",
  "✦ Kids Haircut",
  "✦ Scalp Massage",
  "✦ Precision Fade",
  "✦ Modern Grooming",
];

const Services = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({
    threshold: 0.1,
  });

  return (
    <section id="services" className="py-24 bg-card relative overflow-hidden">
      {/* ── Scrolling Ticker ── */}
      <div className="ticker-wrap py-3.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 mb-20 shadow-lg shadow-amber-500/10">
        <div className="ticker-content">
          {[...ticker, ...ticker].map((item, i) => (
            <span
              key={i}
              className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-zinc-950 whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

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
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold tracking-widest uppercase mb-4">
            <Scissors className="w-3.5 h-3.5" />
            Layanan Unggulan Kami
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mt-2 mb-4 tracking-wide">
            PREMIUM{" "}
            <span className="relative inline-block">
              <span className="animate-shimmer-text">GROOMING SERVICES</span>
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Sentuhan tangan ahli dengan peralatan modern untuk memastikan Anda keluar dengan rasa percaya diri tertinggi
          </p>
        </div>

        {/* ── Service Cards ── */}
        <div
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className="grid md:grid-cols-3 gap-7 lg:gap-8 max-w-7xl mx-auto"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl bg-zinc-950/90 border border-zinc-800/90 hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_20px_50px_-12px_rgba(245,158,11,0.22)] hover:-translate-y-2 ${
                  cardsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-16"
                }`}
                style={{
                  transitionDelay: `${index * 0.15}s`,
                  transitionDuration: "0.7s",
                }}
              >
                <div>
                  {/* Image Banner */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider border shadow-lg backdrop-blur-md ${service.tagColor}`}
                      >
                        {service.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-950/85 text-amber-400 border border-zinc-800 backdrop-blur-md">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {service.rating}
                      </span>
                    </div>

                    {/* Bottom Image Bar: Category & Price */}
                    <div className="absolute bottom-3 inset-x-5 flex items-end justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-amber-500 text-zinc-950 flex items-center justify-center shadow-md">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                            {service.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-zinc-300 font-medium">
                            <Clock className="w-3 h-3 text-amber-400" />
                            {service.duration}
                          </span>
                        </div>
                      </div>

                      <div className="px-3.5 py-1.5 rounded-xl bg-zinc-900/95 border border-amber-500/40 backdrop-blur-md shadow-lg">
                        <span className="text-[10px] text-zinc-400 block leading-none mb-0.5">
                          Mulai dari
                        </span>
                        <span className="text-base font-extrabold text-amber-400 leading-none">
                          {service.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="text-2xl font-display tracking-wide text-white group-hover:text-amber-400 transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Included Perks Grid */}
                    <div className="grid grid-cols-2 gap-2 pt-4 border-t border-zinc-800/80">
                      {service.perks.map((perk, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1.5 text-xs text-zinc-300"
                        >
                          <div className="w-4 h-4 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center flex-shrink-0 text-amber-400">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <span className="truncate">{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 pb-6 pt-1">
                  <Link
                    to={`/client/booking?service=${encodeURIComponent(service.title)}`}
                    className="w-full py-3 px-4 rounded-xl bg-zinc-900 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-500 text-zinc-200 group-hover:text-zinc-950 border border-zinc-800 group-hover:border-amber-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-sm"
                  >
                    <span>Booking Layanan Ini</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
