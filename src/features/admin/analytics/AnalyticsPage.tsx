import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, BarChart3, TrendingUp, Download } from "lucide-react";
import api from "@/services/api";
import { toast } from "sonner";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const AnalyticsPage = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    api
      .get("/appointments")
      .then((res) => {
        setAppointments(res.data || []);
      })
      .catch((err) => {
        console.error("Error loading analytics:", err);
        toast.error("Gagal memuat data analitik");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  // 1. Calculate Monthly Revenue for the last 6 months
  const last6Months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const monthLabel = d.toLocaleString("id-ID", { month: "short" });
    const yearMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    last6Months.push({ label: monthLabel, yearMonth, revenue: 0 });
  }

  appointments.forEach((apt) => {
    if (apt.status === "completed" || apt.status === "confirmed") {
      const ym = apt.date?.substring(0, 7); // e.g. "2024-01"
      const match = last6Months.find((m) => m.yearMonth === ym);
      if (match) {
        match.revenue += apt.price || 0;
      }
    }
  });

  const revenueData = last6Months.map((m) => ({
    month: m.label,
    revenue: m.revenue,
  }));

  // 2. Calculate Service Popularity
  const serviceCounts: { [key: string]: number } = {};
  appointments.forEach((apt) => {
    if (apt.status === "completed" || apt.status === "confirmed") {
      const svcName = apt.service?.name || "Unknown Service";
      serviceCounts[svcName] = (serviceCounts[svcName] || 0) + 1;
    }
  });

  const totalValidApts = Object.values(serviceCounts).reduce(
    (sum, count) => sum + count,
    0,
  );

  const servicePopularity = Object.entries(serviceCounts)
    .map(([name, count]) => ({
      name,
      percentage:
        totalValidApts > 0 ? Math.round((count / totalValidApts) * 100) : 0,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  // 3. Recent Activity from appointments
  // Sort by date/time or ID descending
  const recentActivities = [...appointments]
    .sort((a, b) => b.id - a.id)
    .slice(0, 4)
    .map((apt) => {
      let action = "New appointment created";
      let type = "info";

      if (apt.status === "completed") {
        action = "Service completed";
        type = "success";
      } else if (apt.status === "confirmed") {
        action = "Appointment confirmed";
        type = "success";
      } else if (apt.status === "cancelled") {
        action = "Appointment cancelled";
        type = "warning";
      }

      return {
        action,
        user: apt.customer?.name || "Guest Customer",
        time: `${apt.date} ${apt.time}`,
        type,
      };
    });

  const handleExport = () => {
    // Basic export as JSON file
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(appointments, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "report_analytics.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success("Laporan berhasil diekspor!");
  };

  return (
    <div className="space-y-6">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-8 h-8 border-3 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-muted-foreground animate-pulse">
            Memuat data analitik...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* MONTHLY REVENUE */}
          <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm">
            <h3 className="text-base font-bold mb-5 flex items-center gap-2.5">
              <BarChart3 className="h-5 w-5 text-amber-500" />
              Pendapatan Bulanan
            </h3>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <defs>
                    <linearGradient
                      id="revenueGrad"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="hsl(43 96% 56%)"
                        stopOpacity={0.8}
                      />
                      <stop
                        offset="100%"
                        stopColor="hsl(43 96% 56%)"
                        stopOpacity={0.15}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `Rp ${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderColor: "hsl(var(--border) / 0.4)",
                      borderRadius: "0.75rem",
                      fontSize: "11px",
                    }}
                    formatter={(value: number) =>
                      `Rp ${value.toLocaleString("id-ID")}`
                    }
                    cursor={{ fill: "rgba(255,255,255,0.03)", radius: 4 }}
                  />
                  <Bar
                    dataKey="revenue"
                    radius={[6, 6, 0, 0]}
                    fill="url(#revenueGrad)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* SERVICE POPULARITY */}
          <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm">
            <h3 className="text-base font-bold mb-5 flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              Layanan Terpopuler
            </h3>

            <div className="space-y-4">
              {servicePopularity.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <TrendingUp className="h-8 w-8 text-muted-foreground/30 mb-2" />
                  <p className="text-xs">Belum ada data layanan populer.</p>
                </div>
              ) : (
                servicePopularity.map(({ name, percentage }) => (
                  <div key={name} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-foreground">
                        {name}
                      </span>
                      <span className="text-muted-foreground font-semibold">
                        {percentage}%
                      </span>
                    </div>

                    <div className="w-full bg-muted/50 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full shadow-gold"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* RECENT ACTIVITY */}
          <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-bold flex items-center gap-2.5">
                <Calendar className="h-5 w-5 text-purple-500" />
                Aktivitas Terbaru
              </h3>

              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                disabled={appointments.length === 0}
                className="rounded-xl text-xs border-border/40 hover:bg-muted/80 transition-colors"
              >
                <Download className="h-4 w-4 mr-2" />
                Ekspor Data
              </Button>
            </div>

            <div className="relative pl-6 border-l border-border/40 ml-3 space-y-6 py-1">
              {recentActivities.length === 0 ? (
                <div className="text-center py-8 text-xs text-muted-foreground">
                  Belum ada aktivitas tercatat.
                </div>
              ) : (
                recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="relative group transition-all duration-200"
                  >
                    {/* Bullet dot indicator */}
                    <div
                      className={`absolute -left-[30px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-card flex items-center justify-center shrink-0 ${
                        activity.type === "success"
                          ? "bg-emerald-500"
                          : activity.type === "warning"
                            ? "bg-rose-500"
                            : "bg-blue-500"
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-muted/20 hover:bg-muted/40 border border-border/30 rounded-xl p-3 transition duration-200">
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-foreground">
                          {activity.action}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          Pelanggan: {activity.user}
                        </p>
                      </div>

                      <span className="text-[10px] text-muted-foreground shrink-0 sm:text-right">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPage;
