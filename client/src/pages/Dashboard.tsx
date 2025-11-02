import { Link } from "wouter";
import { FileText, ShoppingCart, Package, BarChart3, Users, Lightbulb, TrendingUp, AlertCircle } from "lucide-react";

export default function Dashboard() {
  const modules = [
    {
      title: "Cases",
      description: "Carrier dispute management",
      icon: FileText,
      path: "/cases",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      phase: "Phase 3",
    },
    {
      title: "Orders",
      description: "Multi-channel order sync",
      icon: ShoppingCart,
      path: "/orders",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      phase: "Phase 6",
    },
    {
      title: "Inventory",
      description: "PO & stock management",
      icon: Package,
      path: "/inventory",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      phase: "Phase 8",
    },
    {
      title: "Reports",
      description: "Analytics & insights",
      icon: BarChart3,
      path: "/reports",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      phase: "Phase 12",
    },
    {
      title: "CRM",
      description: "Customer relationships",
      icon: Users,
      path: "/crm/contacts",
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
      phase: "Phase 9",
    },
    {
      title: "Intelligence",
      description: "Business intelligence",
      icon: Lightbulb,
      path: "/intelligence/brand",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
      phase: "Active",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Hellcat AI V4</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Carrier Dispute Claims Management System
        </p>
      </div>

      {/* Status Banner */}
      <div className="glass-strong p-6 rounded-lg border-l-4 border-primary holographic">
        <div className="flex items-center gap-3">
          <TrendingUp className="text-primary icon-glow" size={24} />
          <div>
            <h2 className="text-xl font-semibold neon-text">Phase 1: Foundation Complete</h2>
            <p className="text-muted-foreground mt-1">
              Navigation structure and Bloomberg Terminal theme applied. Ready for Phase 2: Database Schema.
            </p>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">System Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <Link key={module.path} href={module.path}>
              <div 
                className="glass p-6 rounded-lg hover:bg-secondary/50 transition-all block cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${module.bgColor}`}>
                    <module.icon className={module.color} size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{module.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {module.description}
                    </p>
                    <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                      {module.phase}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Implementation Roadmap */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Implementation Roadmap</h2>
        <div className="glass p-6 rounded-lg space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold">
              ✓
            </div>
            <div>
              <p className="font-medium">Phase 1: Foundation & Navigation</p>
              <p className="text-sm text-muted-foreground">Complete</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold">
              2
            </div>
            <div>
              <p className="font-medium">Phase 2: Database Schema (59 tables)</p>
              <p className="text-sm text-muted-foreground">Next</p>
            </div>
          </div>
          <div className="flex items-center gap-3 opacity-50">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold">
              3
            </div>
            <div>
              <p className="font-medium">Phase 3-15: Core Modules</p>
              <p className="text-sm text-muted-foreground">Upcoming</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">System Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">Total Phases</p>
            <p className="text-3xl font-bold mt-1">15</p>
          </div>
          <div className="glass p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">Database Tables</p>
            <p className="text-3xl font-bold mt-1">59</p>
          </div>
          <div className="glass p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">Voice Commands</p>
            <p className="text-3xl font-bold mt-1">80+</p>
          </div>
          <div className="glass p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">Integrations</p>
            <p className="text-3xl font-bold mt-1">7</p>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="glass p-6 rounded-lg border-l-4 border-blue-500">
        <div className="flex items-start gap-4">
          <AlertCircle className="text-blue-500 mt-1" size={24} />
          <div>
            <h3 className="font-semibold text-lg">Development in Progress</h3>
            <p className="text-muted-foreground mt-1">
              This system is being built incrementally following a 15-phase roadmap. Each module will be fully functional as it's completed. Navigate through the sidebar to explore available sections.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
