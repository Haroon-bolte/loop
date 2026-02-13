import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Share2, Printer, CheckCircle2, AlertOctagon, Activity } from "lucide-react";
import { useIncident, useUpdateIncident } from "../hooks/useIncidents";
import { Timeline } from "../components/Timeline";
import { RunbookStepper } from "../components/RunbookStepper";
import { StatusBadge } from "../components/StatusBadge";
import { Button } from "../components/ui/Button";
import toast from "react-hot-toast";

const IncidentDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: incident, isLoading } = useIncident(id!);
  const updateMutation = useUpdateIncident();

  if (isLoading) return <div className="p-20 text-center font-bold">Loading incident details...</div>;
  if (!incident) return <div className="p-20 text-center font-bold text-red-500">Incident not found</div>;

  const handleStatusChange = (newStatus: string) => {
    updateMutation.mutate({ id: id!, updates: { status: newStatus } }, {
      onSuccess: () => toast.success(`Incident status updated to ${newStatus}`)
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Navigation & Actions */}
      <div className="flex justify-between items-center mb-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-2xl"><Share2 size={18}/></Button>
          <Button variant="outline" className="rounded-2xl"><Printer size={18}/></Button>
          <Button variant="primary" onClick={() => handleStatusChange("RESOLVED")} className="rounded-2xl flex items-center gap-2">
            <CheckCircle2 size={18}/> Resolve Incident
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details & Timeline */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-700/30">
            <div className="flex items-center gap-4 mb-6">
               <StatusBadge status={incident.severity} type="severity" />
               <span className="text-slate-300 font-black">•</span>
               <StatusBadge status={incident.status} />
            </div>
            <h1 className="text-3xl font-black mb-4">{incident.title}</h1>
            <p className="text-slate-500 dark:text-gray-400 leading-relaxed bg-slate-50 dark:bg-gray-900 p-6 rounded-3xl border border-slate-100 dark:border-gray-700 mb-8 font-medium">
              {incident.description}
            </p>

            <div className="border-t border-gray-100 dark:border-gray-700 pt-8">
              <h2 className="text-xl font-black mb-8 flex items-center gap-3">
                <Activity className="text-indigo-600"/> Investigation Timeline
              </h2>
              <Timeline entries={incident.timeline} />
            </div>
          </div>
        </div>

        {/* Right Column: Runbook & Meta */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2.5rem] shadow-2xl text-white">
            <h2 className="text-xl font-black mb-6 flex items-center gap-3">
              <CheckCircle2 size={24}/> Runbook Automation
            </h2>
            {incident.runbook ? (
              <RunbookStepper steps={incident.runbook.steps} onExecuteRollback={() => toast.error("Initiating emergency rollback...")} />
            ) : (
              <div className="text-center py-10 bg-white/10 rounded-3xl backdrop-blur-md">
                <AlertOctagon size={48} className="mx-auto mb-4 opacity-50"/>
                <p className="font-bold opacity-80 mb-6">No runbook attached to this incident</p>
                <Button variant="secondary" className="w-full bg-white text-indigo-600">Attach Runbook</Button>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-700/30">
            <h3 className="font-black mb-6 uppercase text-slate-400 text-xs tracking-widest">Incident Metadata</h3>
            <div className="space-y-6">
              {[
                { label: "Service", value: incident.service },
                { label: "Environment", value: incident.environment.toUpperCase() },
                { label: "Reporter", value: incident.creator.name },
                { label: "Detected At", value: new Date(incident.createdAt).toLocaleString() },
              ].map((meta, i) => (
                <div key={i}>
                  <p className="text-xs font-bold text-slate-400 mb-1">{meta.label}</p>
                  <p className="font-bold text-slate-700 dark:text-slate-300">{meta.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentDetail;
