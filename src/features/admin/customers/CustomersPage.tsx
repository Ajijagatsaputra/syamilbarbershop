import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Mail,
  Phone,
  Plus,
  Edit,
  Eye,
  Trash2,
  Search,
  Calendar,
} from "lucide-react";
import api from "@/services/api";
import { toast } from "sonner";

import { Customer, CustomerModal } from "./types";
import CreateCustomerModal from "./components/CreateCustomerModal";
import ViewCustomerModal from "./components/ViewCustomerModal";
import EditCustomerModal from "./components/EditCustomerModal";
import DeleteCustomerModal from "./components/DeleteCustomerModal";

const CustomersPage = () => {
  const [modal, setModal] = useState<CustomerModal>(null);
  const [selected, setSelected] = useState<Customer | null>(null);
  const [customers, setCustomers] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = () => {
    setIsLoading(true);
    Promise.all([api.get("/customers"), api.get("/appointments")])
      .then(([customersRes, appointmentsRes]) => {
        setCustomers(customersRes.data || []);
        setAppointments(appointmentsRes.data || []);
      })
      .catch((err) => {
        console.error("Error loading customer data:", err);
        toast.error("Gagal memuat data pelanggan");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = () => {
    if (!selected) return;
    api
      .delete(`/customers/${selected.id}`)
      .then(() => {
        toast.success("Pelanggan berhasil dihapus");
        setModal(null);
        fetchData();
      })
      .catch((err) => {
        console.error("Error deleting customer:", err);
        toast.error("Gagal menghapus pelanggan");
      });
  };

  // Compute visits, totalSpent, lastVisit, and status for each customer
  const computedCustomers: Customer[] = customers.map((c) => {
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

    // Get last visit date
    let lastVisit = "-";
    if (validAppointments.length > 0) {
      const dates = validAppointments.map((apt) => new Date(apt.date));
      const latestDate = new Date(Math.max(...dates.map((d) => d.getTime())));
      lastVisit = latestDate.toISOString().split("T")[0];
    }

    return {
      id: c.id,
      name: c.name,
      email: c.email || "-",
      phone: c.phone || "-",
      visits,
      totalSpent,
      lastVisit,
      status: visits > 0 ? "active" : "inactive",
      createdAt: c.createdAt ? new Date(c.createdAt).toLocaleDateString() : "-",
    };
  });

  const filteredCustomers = computedCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <div className="space-y-6">
        <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm">
          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight">Pelanggan</h2>
                <p className="text-xs text-muted-foreground">
                  Kelola basis data dan riwayat kunjungan pelanggan
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari pelanggan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-background border-border/40 rounded-xl text-xs focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 transition duration-200"
                />
              </div>

              <Button
                onClick={() => setModal("create")}
                className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-xl text-xs shadow-md transition-all duration-200 hover:scale-[1.02] shrink-0"
              >
                <Plus className="h-4 w-4 mr-2" />
                Tambah Pelanggan
              </Button>
            </div>
          </div>

          {/* LIST */}
          <div className="grid gap-4">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-muted-foreground animate-pulse">
                  Memuat data pelanggan...
                </p>
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Users className="h-10 w-10 text-muted-foreground/20 mb-2" />
                <p className="text-xs">Tidak ada data pelanggan ditemukan.</p>
              </div>
            ) : (
              filteredCustomers.map((customer) => (
                <Card
                  key={customer.id}
                  className="p-4 bg-muted/30 border border-border/30 hover:border-purple-500/20 rounded-xl hover:shadow-sm hover:bg-muted/50 transition-all duration-200 group"
                >
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm uppercase transition-transform duration-300 group-hover:scale-105">
                        {customer.name.charAt(0)}
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-semibold text-sm text-foreground leading-none">
                          {customer.name}
                        </h3>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5" />
                            {customer.email}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5" />
                            {customer.phone}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6 sm:gap-8 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-border/20">
                      <div className="text-center min-w-[70px]">
                        <p className="text-lg font-bold text-purple-500">
                          {customer.visits}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase font-semibold">
                          Kunjungan
                        </p>
                      </div>

                      <div className="text-center min-w-[110px]">
                        <p className="text-base font-bold text-emerald-500">
                          Rp {customer.totalSpent.toLocaleString("id-ID")}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase font-semibold">
                          Total Belanja
                        </p>
                      </div>

                      <div className="flex gap-1.5 w-full sm:w-auto justify-end">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setSelected(customer);
                            setModal("view");
                          }}
                          className="h-8 w-8 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-200"
                          title="Detail"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setSelected(customer);
                            setModal("edit");
                          }}
                          className="h-8 w-8 rounded-lg hover:bg-purple-500/10 text-muted-foreground hover:text-purple-500 transition-all duration-200"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 rounded-lg hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500 transition-all duration-200"
                          onClick={() => {
                            setSelected(customer);
                            setModal("delete");
                          }}
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* MODALS */}
      <CreateCustomerModal
        open={modal === "create"}
        onClose={() => setModal(null)}
        onSuccess={fetchData}
      />

      <ViewCustomerModal
        open={modal === "view"}
        customer={selected}
        onClose={() => setModal(null)}
      />

      <EditCustomerModal
        open={modal === "edit"}
        customer={selected}
        onClose={() => setModal(null)}
        onSuccess={fetchData}
      />

      <DeleteCustomerModal
        open={modal === "delete"}
        onClose={() => setModal(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default CustomersPage;
