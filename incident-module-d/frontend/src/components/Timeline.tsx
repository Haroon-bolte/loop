import React, { useEffect, useRef } from "react";
import { User, Clock } from "lucide-react";
import { format } from "date-fns"; // Assuming date-fns is available or use native

interface TimelineEntry {
  event: string;
  timestamp: string;
  user?: { name: string };
  metadata?: any;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export const Timeline: React.FC<TimelineProps> = ({ entries }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  return (
    <div ref={scrollRef} className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
      {entries.map((entry, i) => (
        <div key={i} className="flex gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-700 flex items-center justify-center">
              <User size={14} className="text-slate-500" />
            </div>
            {i !== entries.length - 1 && (
              <div className="w-px h-full bg-gray-200 dark:bg-gray-700 my-1" />
            )}
          </div>
          <div className="flex-1 pb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-sm">
                {entry.user?.name || "System"}
              </span>
              <span className="text-[10px] text-gray-400 flex items-center gap-1">
                <Clock size={10} />
                {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800/50 p-3 rounded-2xl border border-gray-100 dark:border-gray-700/50 group-hover:border-indigo-200 transition-colors">
              {entry.event}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
