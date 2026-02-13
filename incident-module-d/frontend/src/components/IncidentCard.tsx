import React from "react";
import { Clock, ShieldAlert, Cpu } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { cn } from "../utils/cn";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Incident {
  _id: string;
  title: string;
  description: string;
  status: string;
  severity: string;
  service: string;
  environment: string;
  creator: User;
  assignee?: User;
  createdAt: string;
  updatedAt: string;
  timeline: any[];
}

interface IncidentCardProps {
  incident: Incident;
  onClick: () => void;
}

const IncidentCard: React.FC<IncidentCardProps> = ({ incident, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-xl border border-white/20 dark:border-gray-700/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <StatusBadge status={incident.severity} type="severity" />
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
          {new Date(incident.createdAt).toLocaleDateString()}
        </span>
      </div>
      
      <h3 className="font-bold text-lg mb-2 group-hover:text-indigo-600 transition-colors">
        {incident.title}
      </h3>
      
      <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-6">
        <span className="flex items-center gap-1"><Cpu size={12}/> {incident.service}</span>
        <span className="flex items-center gap-1"><Clock size={12}/> {incident.environment.toUpperCase()}</span>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-700">
        <StatusBadge status={incident.status} />
        <div className="flex -space-x-2">
           <div className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white dark:border-gray-800 flex items-center justify-center text-[10px] font-bold text-indigo-600">
             {incident.creator.name[0]}
           </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentCard;
