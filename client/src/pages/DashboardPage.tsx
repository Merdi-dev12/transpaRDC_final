import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProductRegistrationModal from "@/components/ProductRegistrationModal";
import InvoiceList from "@/components/InvoiceList";
import ReputationScore from "@/components/ReputationScore";
import { Package, FileText, QrCode, LogOut, LayoutDashboard, Settings } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const [showProductModal, setShowProductModal] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  // TODO: Remove mock functionality - Replace with real user data from auth
  const user = {
    name: "Jean Mukendi",
    email: "jean@transpard.com",
  };

  // TODO: Remove mock functionality - Replace with real stats from API
  const stats = [
    { label: "Produits enregistrés", value: "248", icon: Package },
    { label: "Factures ce mois", value: "12", icon: FileText },
    { label: "QR Codes générés", value: "248", icon: QrCode },
  ];

  const handleLogout = () => {
    console.log("Logging out...");
    // TODO: Remove mock functionality - Implement actual logout
    setLocation("/");
  };

  const menuItems = [
    { title: "Tableau de bord", icon: LayoutDashboard, id: "dashboard" },
    { title: "Produits", icon: Package, id: "products" },
    { title: "Factures", icon: FileText, id: "invoices" },
    { title: "Paramètres", icon: Settings, id: "settings" },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarContent>
            <div className="p-6">
              <h1 className="text-xl font-bold text-primary" data-testid="text-app-name">
                TranspaRDC
              </h1>
            </div>

            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveTab(item.id)}
                        className={activeTab === item.id ? "bg-sidebar-accent" : ""}
                        data-testid={`button-nav-${item.id}`}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <div className="mt-auto p-4 border-t">
              <div className="mb-4 p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium" data-testid="text-user-name">{user.name}</p>
                <p className="text-xs text-muted-foreground" data-testid="text-user-email">{user.email}</p>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b bg-card">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h2 className="text-xl font-semibold" data-testid="text-page-title">
                {menuItems.find(item => item.id === activeTab)?.title}
              </h2>
            </div>
            <Button onClick={() => setShowProductModal(true)} data-testid="button-register-product">
              <Package className="w-4 h-4 mr-2" />
              Enregistrer un produit
            </Button>
          </header>

          <main className="flex-1 overflow-auto p-6 space-y-6">
            {activeTab === "dashboard" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {stats.map((stat, index) => (
                    <Card key={index} data-testid={`card-stat-${index}`}>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          {stat.label}
                        </CardTitle>
                        <stat.icon className="w-4 h-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold" data-testid={`text-stat-value-${index}`}>
                          {stat.value}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <InvoiceList />
                  </div>
                  <div>
                    <ReputationScore />
                  </div>
                </div>
              </>
            )}

            {activeTab === "products" && (
              <Card>
                <CardHeader>
                  <CardTitle>Gestion des produits</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Liste des produits enregistrés à venir...
                  </p>
                </CardContent>
              </Card>
            )}

            {activeTab === "invoices" && (
              <InvoiceList />
            )}

            {activeTab === "settings" && (
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Options de configuration à venir...
                  </p>
                </CardContent>
              </Card>
            )}
          </main>
        </div>

        <ProductRegistrationModal
          open={showProductModal}
          onOpenChange={setShowProductModal}
        />
      </div>
    </SidebarProvider>
  );
}
