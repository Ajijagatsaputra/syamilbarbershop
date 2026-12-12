import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import {
  LayoutDashboard,
  Calendar,
  Users,
  Package,
  BarChart3,
  Settings,
  LogOut,
  Scissors,
  User,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

type AdminSidebarProps = {
  onLogout: () => void;
};

const AdminSidebar = ({ onLogout }: AdminSidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Appointments",
      path: "/admin/appointments",
      icon: Calendar,
    },
    {
      label: "Customers",
      path: "/admin/customers",
      icon: Users,
    },
    {
      label: "Services",
      path: "/admin/services",
      icon: Package,
    },
    {
      label: "Analytics",
      path: "/admin/analytics",
      icon: BarChart3,
    },
  ];

  return (
    <Sidebar className="border-r border-border/40 bg-card/95 backdrop-blur-md transition-all duration-200">
      {/* ================= HEADER ================= */}
      <SidebarHeader className="border-b border-border/40 px-4 py-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-gold shrink-0 transition-transform duration-300 hover:rotate-12">
            <Scissors className="h-5 w-5 text-white" />
          </div>
          <div className="group-data-[state=collapsed]:hidden transition-all duration-200">
            <h2 className="font-bold text-sm tracking-wider bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              SYAMIL
            </h2>
            <p className="text-[10px] text-muted-foreground uppercase font-semibold">Admin Panel</p>
          </div>
        </div>
      </SidebarHeader>

      {/* ================= CONTENT ================= */}
      <SidebarContent className="px-2 py-3 space-y-4">
        {/* MAIN MENU */}
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest group-data-[state=collapsed]:hidden">
            Main Menu
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-1.5">
            <SidebarMenu>
              {menu.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      onClick={() => navigate(item.path)}
                      isActive={isActive}
                      className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 hover:translate-x-1 outline-none ${
                        isActive
                          ? "bg-gradient-to-r from-amber-500/10 to-amber-500/0 text-amber-500 font-semibold"
                          : "hover:bg-muted/50 hover:text-foreground text-muted-foreground"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-1/4 w-[3px] h-1/2 bg-amber-500 rounded-r-full" />
                      )}
                      <item.icon className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                        isActive ? "text-amber-500" : "text-muted-foreground"
                      }`} />
                      <span className="text-xs group-data-[state=collapsed]:hidden">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ACCOUNT */}
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest group-data-[state=collapsed]:hidden">
            Account
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-1.5">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => navigate("/admin/profile")}
                  isActive={location.pathname === "/admin/profile"}
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 hover:translate-x-1 outline-none ${
                    location.pathname === "/admin/profile"
                      ? "bg-gradient-to-r from-amber-500/10 to-amber-500/0 text-amber-500 font-semibold"
                      : "hover:bg-muted/50 hover:text-foreground text-muted-foreground"
                  }`}
                >
                  {location.pathname === "/admin/profile" && (
                    <span className="absolute left-0 top-1/4 w-[3px] h-1/2 bg-amber-500 rounded-r-full" />
                  )}
                  <User className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                    location.pathname === "/admin/profile" ? "text-amber-500" : "text-muted-foreground"
                  }`} />
                  <span className="text-xs group-data-[state=collapsed]:hidden">Profile</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => navigate("/admin/settings")}
                  isActive={location.pathname === "/admin/settings"}
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 hover:translate-x-1 outline-none ${
                    location.pathname === "/admin/settings"
                      ? "bg-gradient-to-r from-amber-500/10 to-amber-500/0 text-amber-500 font-semibold"
                      : "hover:bg-muted/50 hover:text-foreground text-muted-foreground"
                  }`}
                >
                  {location.pathname === "/admin/settings" && (
                    <span className="absolute left-0 top-1/4 w-[3px] h-1/2 bg-amber-500 rounded-r-full" />
                  )}
                  <Settings className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                    location.pathname === "/admin/settings" ? "text-amber-500" : "text-muted-foreground"
                  }`} />
                  <span className="text-xs group-data-[state=collapsed]:hidden">Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ================= FOOTER ================= */}
      <SidebarFooter className="border-t border-border/40 p-2 shrink-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={onLogout}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-rose-500 hover:bg-rose-500/10 hover:text-rose-500 outline-none w-full"
            >
              <LogOut className="h-4.5 w-4.5 shrink-0" />
              <span className="text-xs font-semibold group-data-[state=collapsed]:hidden">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;
