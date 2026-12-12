import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { ServiceItem, formatRupiah, getServiceImage } from "../types";

interface ServicesTabProps {
  services: ServiceItem[];
}

export const ServicesTab = ({ services }: ServicesTabProps) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-white">Katalog Layanan & Paket</h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
          Pilih layanan perawatan terbaik dan langsung jadwalkan kunjungan Anda
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => (
          <Card
            key={srv.id}
            className="group bg-zinc-900/90 border-zinc-800/90 hover:border-amber-500/50 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl"
          >
            <div>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getServiceImage(srv.name, srv.category)}
                  alt={srv.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-zinc-950/85 text-amber-400 border border-amber-500/30 backdrop-blur-md">
                  {srv.category || "Barbershop"}
                </span>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-xl text-xs font-semibold bg-zinc-950/90 text-zinc-200 border border-zinc-800">
                  ⏱️ {srv.duration} Menit
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {srv.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Termasuk sesi konsultasi model rambut bersama barber profesional, pencucian rambut menyegarkan, dan penataan pomade/vitamin.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">
                  Harga Layanan
                </span>
                <span className="text-xl font-extrabold text-amber-400">
                  {formatRupiah(srv.price)}
                </span>
              </div>
              <Button
                asChild
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold rounded-xl"
              >
                <Link to={`/client/booking?service=${encodeURIComponent(srv.name)}`}>
                  Booking
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

