import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Users,
  Calendar,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  XCircle,
  CreditCard,
} from "lucide-react";
import api from "@/services/api";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const DashboardPage = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const loadData = () => {
    setIsLoading(true);
    Promise.all([api.get("/appointments"), api.get("/customers")])
      .then(([appointmentsRes, customersRes]) => {
        setAppointments(appointmentsRes.data || []);
        setCustomers(customersRes.data || []);
      })
      .catch((err) => {
        console.error("Error loading dashboard data:", err);
        toast.error("Gagal memuat data dashboard");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleQuickVerify = (
    id: number,
    status: "confirmed" | "cancelled" | "completed",
  ) => {
    setUpdatingId(id);
    api
      .put(`/appointments/${id}/status`, { status })
      .then(() => {
        setAppointments((prev) =>
          prev.map((apt) => (apt.id === id ? { ...apt, status } : apt)),
        );
        toast.success(
          status === "confirmed"
            ? "Booking berhasil diverifikasi & dikonfirmasi! ✅"
            : status === "completed"
              ? "Layanan ditandai selesai! 🎉"
              : "Booking dibatalkan",
        );
      })
      .catch(() => toast.error("Gagal memperbarui status booking"))
      .finally(() => setUpdatingId(null));
  };

  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const todayString = `${year}-${month}-${day}`;

  const todayAppointments = appointments
    .filter((a) => (a.date ? a.date.split("T")[0] : "") === todayString)
    .sort((a, b) => a.time.localeCompare(b.time));

  const pendingAppointments = appointments
    .filter((a) => a.status === "pending")
    .sort((a, b) => b.id - a.id);

  const todayRevenue = todayAppointments
    .filter((a) => a.status === "completed" || a.status === "confirmed")
    .reduce((sum, a) => sum + (a.price || 0), 0);

  const computedCustomers = customers.map((c) => {
    const customerAppointments = appointments.filter(
      (apt) => apt.customer_id === c.id,
    );
    const validAppointments = customerAppointments.filter(
      (apt) => apt.status === "completed" || apt.status === "confirmed",
    );

    const visits = validAppointments.length;
    const totalSpent = validAppointments.reduce(
      (sum, apt) => sum + (apt.price || 0),
      0,
    );

    return {
      id: c.id,
      name: c.name,
      visits,
      totalSpent,
    };
  });

  const topCustomers = computedCustomers
    .filter((c) => c.visits > 0)
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground animate-pulse">
            Memuat dashboard...
          </p>
        </div>
      ) : (
        <>
          {/* KPI CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-5 bg-card border-border/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full group-hover:bg-amber-500/10 transition-colors" />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Jadwal Hari Ini
                  </p>
                  <h4 className="text-2xl font-bold mt-1 font-display">
                    {todayAppointments.length}
                  </h4>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-card border-border/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-bl-full group-hover:bg-yellow-500/10 transition-colors" />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-500 shrink-0">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Perlu Verifikasi (Pending)
                  </p>
                  <h4 className="text-2xl font-bold mt-1 font-display text-amber-400">
                    {pendingAppointments.length}
                  </h4>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-card border-border/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full group-hover:bg-emerald-500/10 transition-colors" />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 shrink-0">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Estimasi Omzet Hari Ini
                  </p>
                  <h4 className="text-2xl font-bold mt-1 font-display text-emerald-500">
                    Rp {todayRevenue.toLocaleString("id-ID")}
                  </h4>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-card border-border/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full group-hover:bg-purple-500/10 transition-colors" />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 shrink-0">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Total Pelanggan
                  </p>
                  <h4 className="text-2xl font-bold mt-1 font-display">
                    {customers.length}
                  </h4>
                </div>
              </div>
            </Card>
          </div>

          {/* PENDING VERIFICATION QUEUE */}
          <Card className="p-6 bg-card border-amber-500/30 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-500">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold">
                    Menunggu Verifikasi Pembayaran ({pendingAppointments.length})
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Booking baru dari pelanggan yang menunggu verifikasi admin
                  </p>
                </div>
              </div>
              <Link
                to="/admin/appointments"
                className="text-xs font-semibold text-amber-500 hover:underline"
              >
                Kelola Semua →
              </Link>
            </div>

            {pendingAppointments.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground bg-muted/20 rounded-xl border border-border/30">
                Semua booking pelanggan sudah diverifikasi! 🎉
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {pendingAppointments.slice(0, 6).map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 rounded-xl bg-muted/30 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-amber-500">
                          #SYM-{String(apt.id).padStart(4, "0")}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[10px] font-bold uppercase">
                          <CreditCard className="w-2.5 h-2.5" />
                          {apt.payment_method || "Cash"}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-foreground">
                        {apt.customer?.name}{" "}
                        <span className="text-xs font-normal text-muted-foreground">
                          ({apt.customer?.phone})
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {apt.service?.name} •{" "}
                        <strong className="text-foreground">
                          {apt.date ? apt.date.split("T")[0] : ""} ({apt.time})
                        </strong>{" "}
                        •{" "}
                        <span className="text-emerald-500 font-bold">
                          Rp {apt.price?.toLocaleString("id-ID")}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        disabled={updatingId === apt.id}
                        onClick={() => handleQuickVerify(apt.id, "confirmed")}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs h-8 px-3 font-semibold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                        Verifikasi
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={updatingId === apt.id}
                        onClick={() => handleQuickVerify(apt.id, "cancelled")}
                        className="border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-lg text-xs h-8 px-2.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* TODAY SCHEDULE */}
            <Card className="p-6 bg-card border-border/40 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-amber-500" />
                  Jadwal Hari Ini ({todayAppointments.length})
                </h3>
              </div>

              <div className="space-y-3">
                {todayAppointments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Calendar className="h-8 w-8 text-muted-foreground/30 mb-2" />
                    <p className="text-xs">
                      Tidak ada jadwal janji temu untuk hari ini.
                    </p>
                  </div>
                ) : (
                  todayAppointments.slice(0, 5).map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3.5 bg-muted/30 border border-border/30 hover:border-amber-500/20 rounded-xl hover:bg-muted/60 hover:shadow-sm transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center shrink-0">
                          <Clock className="h-5 w-5 text-amber-500" />
                        </div>

                        <div>
                          <p className="font-semibold text-xs text-foreground leading-none">
                            {apt.customer?.name}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1 leading-none">
                            {apt.service?.name}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                        <p className="text-xs font-bold leading-none">
                          {apt.time}
                        </p>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize border ${
                            apt.status === "confirmed"
                              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                              : apt.status === "completed"
                                ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                                : apt.status === "cancelled"
                                  ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                  : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                          }`}
                        >
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>

            {/* TOP CUSTOMERS */}
            <Card className="p-6 bg-card border-border/40 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold flex items-center gap-2.5">
                  <Users className="h-5 w-5 text-purple-500" />
                  Pelanggan Teratas
                </h3>
              </div>

              <div className="space-y-3">
                {topCustomers.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Users className="h-8 w-8 text-muted-foreground/30 mb-2" />
                    <p className="text-xs">
                      Belum ada transaksi selesai dari pelanggan.
                    </p>
                  </div>
                ) : (
                  topCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className="flex items-center justify-between p-3.5 bg-muted/30 border border-border/30 hover:border-purple-500/20 rounded-xl hover:bg-muted/60 hover:shadow-sm transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm uppercase">
                          {customer.name.charAt(0)}
                        </div>

                        <div>
                          <p className="font-semibold text-xs text-foreground leading-none">
                            {customer.name}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1 leading-none">
                            {customer.visits} Kunjungan
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-xs font-bold text-emerald-500">
                          Rp {customer.totalSpent.toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
