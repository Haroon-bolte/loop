import React, { useState } from "react";
import { Search, Plus, Filter, AlertTriangle, Activity, CheckCircle } from "lucide-react";
import { useIncidents } from "../hooks/useIncidents";
import { StatusBadge } from "../components/StatusBadge";
import { Button } from "../components/ui/Button";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { cn } from "../utils/cn";

const IncidentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ status: "", severity: "", search: "" });
  const { data, isLoading } = useIncidents(filters);

  const incidents = data?.incidents || [];
  const stats = {
    open: incidents.filter((i: any) => i.status === "OPEN").length,
    critical: incidents.filter((i: any) => i.severity === "CRITICAL").length,
    resolved: incidents.filter((i: any) => i.status === "RESOLVED").length,
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Incident Engine
          </h1>
          <p className="text-slate-500 font-medium">Monitoring system health and response</p>
        </div>
        <Button onClick={() => toast.success("Creation feature coming soon!")} className="flex items-center gap-2 px-8 py-4 rounded-2xl shadow-xl hover:shadow-indigo-500/20">
          <Plus size={20} />
          Create Incident
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Active Incidents", value: stats.open, icon: <Activity className="text-indigo-600"/>, color: "bg-indigo-50" },
          { label: "Critical Priority", value: stats.critical, icon: <AlertTriangle className="text-red-600"/>, color: "bg-red-50" },
          { label: "Resolved Today", value: stats.resolved, icon: <CheckCircle className="text-emerald-600"/>, color: "bg-emerald-50" },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-2xl border border-white/20 dark:border-gray-700/30 flex items-center justify-between group hover:-translate-y-1 transition-all duration-300">
            <div>
              <p className="text-sm font-bold text-slate-400 mb-1">{stat.label}</p>
              <p className="text-4xl font-black">{stat.value}</p>
            </div>
            <div className={`w-16 h-16 ${stat.color} dark:bg-gray-700 rounded-3xl flex items-center justify-center group-hover:rotate-12 transition-transform`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-700/30 overflow-hidden">
        {/* Toolbar */}
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by title, service or environment..." 
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-gray-900 border-none focus:ring-2 focus:ring-indigo-500 transition-all"
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
          <div className="flex gap-3">
             <Button variant="outline" className="flex items-center gap-2"><Filter size={18}/> Filters</Button>
             <Button variant="secondary" onClick={() => window.location.reload()}>Refresh</Button>
          </div>
        </div>

        {/* List */}
        <div className="p-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"/>
              <p className="font-bold text-slate-400">Fetching incidents...</p>
            </div>
          ) : (
            <div className="space-y-2">
              {incidents.map((incident: any) => (
                <div 
                  key={incident._id}
                  onClick={() => navigate(`/incident/${incident._id}`)}
                  className="group flex items-center justify-between p-6 rounded-3xl hover:bg-slate-50 dark:hover:bg-gray-700/30 transition-all cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-gray-700"
                >
                  <div className="flex gap-6 items-center">
                    <div className={cn(
                      "w-4 h-12 rounded-full",
                      incident.severity === "CRITICAL" ? "bg-red-500" :
                      incident.severity === "HIGH" ? "bg-orange-500" : "bg-emerald-500"
                    )}/>
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-indigo-600 transition-colors">{incident.title}</h3>
                      <p className="text-sm text-slate-400 font-medium">{incident.service} • {incident.environment.toUpperCase()} • INC-{incident._id.slice(-6).toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-bold italic text-slate-300 mb-1">{new Date(incident.createdAt).toLocaleDateString()}</p>
                      <StatusBadge status={incident.status} />
                    </div>
                    <StatusBadge status={incident.severity} type="severity" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IncidentDashboard;
