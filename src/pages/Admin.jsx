import { useState } from "react";
import { cn } from "@/lib/utils";
import { Upload, FileText, Users, BarChart3, Settings } from "lucide-react";
import AdminUploadVideo from "../components/admin/AdminUploadVideo";
import AdminCreateArticle from "../components/admin/AdminCreateArticle";
import AdminManageTeams from "../components/admin/AdminManageTeams";
import AdminDashboard from "../components/admin/AdminDashboard";

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "upload", label: "Carregar Vídeo", icon: Upload },
  { id: "article", label: "Criar Artigo", icon: FileText },
  { id: "teams", label: "Gerir Equipas", icon: Users },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6 pb-12">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Settings className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-poppins font-bold text-2xl">Administração CMS</h1>
          <p className="text-sm text-muted-foreground">Sistema de gestão de conteúdos</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all border",
              activeTab === tab.id
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "dashboard" && <AdminDashboard />}
      {activeTab === "upload" && <AdminUploadVideo />}
      {activeTab === "article" && <AdminCreateArticle />}
      {activeTab === "teams" && <AdminManageTeams />}
    </div>
  );
}