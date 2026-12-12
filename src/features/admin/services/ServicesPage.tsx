import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Plus, Edit, Trash2 } from "lucide-react";
import api from "@/services/api";

import { Service, ServiceModal } from "./types";
import CreateServiceModal from "./components/CreateServiceModal";
import EditServiceModal from "./components/EditServiceModal";
import DeleteServiceModal from "./components/DeleteServiceModal";
import { useToast } from "@/hooks/use-toast";

const ServicesPage = () => {
  const [modal, setModal] = useState<ServiceModal>(null);
  const [selected, setSelected] = useState<Service | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const { toast } = useToast();

  const fetchServices = () => {
    api
      .get("/services")
      .then((response) => setServices(response.data))
      .catch((error) => console.error("Error fetching services:", error));
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreate = (data: Partial<Service>) => {
    api
      .post("/services", data)
      .then(() => {
        toast({
          title: "Success",
          description: "Service created successfully",
        });
        setModal(null);
        fetchServices();
      })
      .catch((error) => {
        toast({
          variant: "destructive",
          title: "Error",
          description:
            error.response?.data?.error || "Failed to create service",
        });
      });
  };

  const handleEdit = (data: Partial<Service>) => {
    if (!selected) return;
    api
      .put(`/services/${selected.id}`, data)
      .then(() => {
        toast({
          title: "Success",
          description: "Service updated successfully",
        });
        setModal(null);
        fetchServices();
      })
      .catch((error) => {
        toast({
          variant: "destructive",
          title: "Error",
          description:
            error.response?.data?.error || "Failed to update service",
        });
      });
  };

  const handleDelete = () => {
    if (!selected) return;
    api
      .delete(`/services/${selected.id}`)
      .then(() => {
        toast({
          title: "Success",
          description: "Service deleted successfully",
        });
        setModal(null);
        fetchServices();
      })
      .catch((error) => {
        toast({
          variant: "destructive",
          title: "Error",
          description:
            error.response?.data?.error || "Failed to delete service",
        });
      });
  };

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-6 bg-card border-border/40 rounded-xl shadow-sm">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
              <Scissors className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Katalog Layanan
              </h2>
              <p className="text-xs text-muted-foreground">
                Kelola harga, durasi, dan kategori layanan barbershop
              </p>
            </div>
          </div>

          <Button
            onClick={() => setModal("create")}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs shadow-md transition-all duration-200 hover:scale-[1.02] shrink-0"
          >
            <Plus className="h-4 w-4 mr-2" />
            Tambah Layanan
          </Button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.id}
              className="p-5 bg-muted/20 border border-border/30 hover:border-amber-500/20 rounded-xl hover:shadow-md hover:bg-muted/40 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-bl-full group-hover:bg-amber-500/10 transition-colors" />

              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-gold transition-transform duration-300 group-hover:rotate-6">
                    <Scissors className="h-5 w-5 text-white" />
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
                      service.status === "active"
                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                        : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    }`}
                  >
                    {service.status}
                  </span>
                </div>

                <h3 className="font-semibold text-base text-foreground mb-3 leading-tight group-hover:text-amber-500 transition-colors">
                  {service.name}
                </h3>

                <div className="space-y-2 mb-6 text-xs border-b border-border/20 pb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Harga</span>
                    <span className="font-bold text-amber-500 text-sm">
                      Rp {service.price.toLocaleString("id-ID")}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Durasi</span>
                    <span className="font-semibold text-foreground">
                      {service.duration} menit
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Kategori</span>
                    <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full text-[10px] font-medium uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 rounded-xl text-xs border-border/40 hover:bg-amber-500/10 hover:text-amber-500 hover:border-amber-500/20 transition-all duration-200"
                  onClick={() => {
                    setSelected(service);
                    setModal("edit");
                  }}
                >
                  <Edit className="h-3.5 w-3.5 mr-1.5" /> Edit
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 rounded-xl text-xs border-border/40 text-rose-500 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/20 transition-all duration-200"
                  onClick={() => {
                    setSelected(service);
                    setModal("delete");
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Hapus
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* MODALS */}
      <CreateServiceModal
        open={modal === "create"}
        onClose={() => setModal(null)}
        onSubmit={handleCreate}
      />

      <EditServiceModal
        open={modal === "edit"}
        service={selected}
        onClose={() => setModal(null)}
        onSubmit={handleEdit}
      />

      <DeleteServiceModal
        open={modal === "delete"}
        service={selected}
        onClose={() => setModal(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default ServicesPage;
