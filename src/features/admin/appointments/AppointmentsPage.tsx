import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  Edit,
  Eye,
  Plus,
  Search,
  Trash2,
  CheckCircle2,
  XCircle,
  CheckCheck,
  CreditCard,
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import api from "@/services/api";
import { toast } from "sonner";

import { Appointment, AppointmentModal, AppointmentStatus } from "./types";

import CreateAppointmentModal from "./components/CreateAppointmentModal";
import ViewAppointmentModal from "./components/ViewAppointmentModal";
import EditAppointmentModal from "./components/EditAppointmentModal";
import DeleteAppointmentModal from "./components/DeleteAppointmentModal";

const AppointmentsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [modal, setModal] = useState<AppointmentModal>(null);
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchAppointments = () => {
    setIsLoading(true);
    api
      .get("/appointments")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [];
        // Sort newest / pending first
        list.sort((a: Appointment, b: Appointment) => b.id - a.id);
        setAppointments(list);
      })
      .catch((err) => {
        console.error("Error fetching appointments:", err);
        toast.error("Gagal memuat data janji temu");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleUpdateStatus = (id: number, status: AppointmentStatus) => {
    setUpdatingId(id);
    api
      .put(`/appointments/${id}/status`, { status })
      .then(() => {
        setAppointments((prev) =>
          prev.map((apt) => (apt.id === id ? { ...apt, status } : apt)),
        );
        const msg =
          status === "confirmed"
            ? "Pembayaran diverifikasi & jadwal dikonfirmasi! ✅"
            : status === "completed"
              ? "Layanan ditandai selesai! 🎉"
              : "Jadwal dibatalkan";
        toast.success(msg);
      })
      .catch((err) => {
        console.error("Error updating status:", err);
        toast.error("Gagal memperbarui status janji temu");
      })
      .finally(() => {
        setUpdatingId(null);
      });
  };

  const handleDelete = () => {
    if (!selected) return;
    api
      .delete(`/appointments/${selected.id}`)
      .then(() => {
        toast.success("Janji temu berhasil dihapus");
        setModal(null);
        fetchAppointments();
      })
      .catch((err) => {
        console.error("Error deleting appointment:", err);
        toast.error("Gagal menghapus janji temu");
      });
  };

  const pendingCount = useMemo(
    () => appointments.filter((a) => a.status === "pending").length,
    [appointments],
  );

  const filteredAppointments = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesStatus =
        statusFilter === "all" || apt.status === statusFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        apt.customer?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.customer?.phone?.includes(searchQuery) ||
        apt.service?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(apt.id).includes(searchQuery);
      return matchesStatus && matchesQuery;
    });
  }, [appointments, statusFilter, searchQuery]);

  const filterTabs = [
    { id: "all", label: "Semua", count: appointments.length },
    {
      id: "pending",
      label: "Perlu Verifikasi",
      count: pendingCount,
      highlight: pendingCount > 0,
    },
    {
      id: "confirmed",
      label: "Dikonfirmasi",
      count: appointments.filter((a) => a.status === "confirmed").length,
    },
    {
      id: "completed",
      label: "Selesai",
      count: appointments.filter((a) => a.status === "completed").length,
    },
    {
      id: "cancelled",
      label: "Dibatalkan",
      count: appointments.filter((a) => a.status === "cancelled").length,
    },
  ];

  return (
    <>
      <div className="space-y-6">
        <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm">
          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight">
                  Verifikasi & Janji Temu Pelanggan
                </h2>
                <p className="text-xs text-muted-foreground">
                  Verifikasi pembayaran booking masuk dan kelola jadwal pelanggan
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari nama, HP, layanan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-amber-500"
                />
              </div>

              <Button
                onClick={() => setModal("create")}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs shadow-md shrink-0"
              >
                <Plus className="h-4 w-4 mr-2" />
                Tambah Janji Temu
              </Button>
            </div>
          </div>

          {/* STATUS FILTER TABS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 border-b border-border/30">
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? "bg-amber-500 text-zinc-950 shadow-sm"
                      : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active
                        ? "bg-zinc-950 text-amber-400"
                        : tab.highlight
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/40 animate-pulse"
                          : "bg-background text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* TABLE CONTAINER */}
          <div className="overflow-x-auto -mx-5 md:mx-0 border border-border/30 rounded-xl bg-card">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="w-8 h-8 border-3 border-amber-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-muted-foreground animate-pulse">
                  Memuat data...
                </p>
              </div>
            ) : filteredAppointments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Calendar className="h-10 w-10 text-muted-foreground/20 mb-2" />
                <p className="text-xs">Tidak ada data janji temu ditemukan.</p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-border/30 text-xs">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground">
                      Kode
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground">
                      Pelanggan
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground">
                      Layanan
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground">
                      Jadwal
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground">
                      Pembayaran
                    </th>
                    <th className="px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3.5 text-center text-xs font-semibold text-muted-foreground">
                      Verifikasi & Aksi
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border/20">
                  {filteredAppointments.map((apt) => (
                    <tr
                      key={apt.id}
                      className={`hover:bg-muted/20 transition-colors ${
                        apt.status === "pending" ? "bg-amber-500/[0.03]" : ""
                      }`}
                    >
                      <td className="px-4 py-4 font-mono font-bold text-amber-500">
                        #SYM-{String(apt.id).padStart(4, "0")}
                      </td>

                      <td className="px-4 py-4">
                        <div className="font-semibold text-foreground">
                          {apt.customer?.name}
                        </div>
                        <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">
                          {apt.customer?.phone}
                        </div>
                      </td>

                      <td className="px-4 py-4 font-medium">
                        {apt.service?.name}
                      </td>

                      <td className="px-4 py-4">
                        <div className="font-medium text-foreground">
                          {apt.date ? apt.date.split("T")[0] : ""}
                        </div>
                        <div className="text-[10px] text-amber-400 font-semibold mt-0.5">
                          {apt.time} WIB
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="font-bold text-emerald-500">
                          Rp {apt.price?.toLocaleString("id-ID")}
                        </div>
                        <span className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded bg-muted text-[10px] font-bold uppercase text-muted-foreground">
                          <CreditCard className="w-2.5 h-2.5 text-amber-500" />
                          {apt.payment_method || "Cash"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold capitalize border ${
                            apt.status === "confirmed"
                              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                              : apt.status === "completed"
                                ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                                : apt.status === "cancelled"
                                  ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                  : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              apt.status === "confirmed"
                                ? "bg-emerald-500"
                                : apt.status === "completed"
                                  ? "bg-blue-500"
                                  : apt.status === "cancelled"
                                    ? "bg-rose-500"
                                    : "bg-amber-500 animate-pulse"
                            }`}
                          />
                          {apt.status === "pending"
                            ? "Menunggu Verifikasi"
                            : apt.status}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-center">
                        <div className="flex items-center justify-center gap-1.5 flex-wrap">
                          {/* Quick Verify / Reject for Pending Bookings */}
                          {apt.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                disabled={updatingId === apt.id}
                                onClick={() =>
                                  handleUpdateStatus(apt.id, "confirmed")
                                }
                                className="h-7 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold"
                                title="Verifikasi Pembayaran & Konfirmasi"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                                Verifikasi
                              </Button>

                              <Button
                                size="icon"
                                variant="ghost"
                                disabled={updatingId === apt.id}
                                onClick={() =>
                                  handleUpdateStatus(apt.id, "cancelled")
                                }
                                className="h-7 w-7 rounded-lg hover:bg-rose-500/15 text-rose-500"
                                title="Tolak / Batalkan"
                              >
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </>
                          )}

                          {/* Mark Completed for Confirmed Bookings */}
                          {apt.status === "confirmed" && (
                            <Button
                              size="sm"
                              disabled={updatingId === apt.id}
                              onClick={() =>
                                handleUpdateStatus(apt.id, "completed")
                              }
                              className="h-7 px-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-semibold"
                              title="Tandai Layanan Selesai"
                            >
                              <CheckCheck className="h-3.5 w-3.5 mr-1" />
                              Selesai
                            </Button>
                          )}

                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setSelected(apt);
                              setModal("view");
                            }}
                            className="h-7 w-7 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                            title="Detail"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>

                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setSelected(apt);
                              setModal("edit");
                            }}
                            className="h-7 w-7 rounded-lg hover:bg-amber-500/10 text-muted-foreground hover:text-amber-500"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>

                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setSelected(apt);
                              setModal("delete");
                            }}
                            className="h-7 w-7 rounded-lg hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500"
                            title="Hapus"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>
      </div>

      {/* MODALS */}
      <CreateAppointmentModal
        open={modal === "create"}
        onClose={() => setModal(null)}
        onSuccess={fetchAppointments}
      />

      <ViewAppointmentModal
        open={modal === "view"}
        appointment={selected}
        onClose={() => setModal(null)}
        onUpdateStatus={handleUpdateStatus}
      />

      <EditAppointmentModal
        open={modal === "edit"}
        appointment={selected}
        onClose={() => setModal(null)}
        onSuccess={fetchAppointments}
      />

      <DeleteAppointmentModal
        open={modal === "delete"}
        onClose={() => setModal(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default AppointmentsPage;
