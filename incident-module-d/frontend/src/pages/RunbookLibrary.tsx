import React from "react";
import { Book, Plus, Zap, ShieldCheck, Activity } from "lucide-react";
import { Button } from "../components/ui/Button";
import toast from "react-hot-toast";

const RunbookLibrary: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Runbook Library</h1>
          <p className="text-slate-500 font-medium">Standardized procedures for incident response</p>
        </div>
        <Button onClick={() => toast.success("Creation feature coming soon!")} className="flex items-center gap-2">
          <Plus size={20} />
          Build New Runbook
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: "Database Failover", type: "DB", steps: 8, success: 98, icon: <Activity className="text-indigo-600"/> },
          { name: "S3 Bucket Cleanup", type: "INFRA", steps: 5, success: 100, icon: <ShieldCheck className="text-emerald-600"/> },
          { name: "NodeJS OOM Restart", type: "APP", steps: 3, success: 92, icon: <Zap className="text-amber-600"/> },
        ].map((runbook, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-10 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-700/30 group hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 bg-slate-50 dark:bg-gray-700 rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
               {runbook.icon}
            </div>
            <h3 className="text-2xl font-black mb-2">{runbook.name}</h3>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-6">{runbook.type} • {runbook.steps} STEPS</p>
            
            <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-700">
              <div className="text-sm font-black">
                <span className="text-emerald-500">{runbook.success}%</span> success rate
              </div>
              <Button size="sm" variant="secondary" className="rounded-2xl">Manage</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RunbookLibrary;
