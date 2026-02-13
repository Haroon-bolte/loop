import React, { useState } from "react";
import { CheckCircle2, Circle, Play, AlertCircle } from "lucide-react";
import { Button } from "./ui/Button";

interface Step {
  id: string;
  title: string;
  description: string;
  actionType: "MANUAL" | "AUTO" | "SCRIPT";
  status?: "pending" | "running" | "completed" | "failed";
}

interface RunbookStepperProps {
  steps: Step[];
  onExecuteRollback?: () => void;
}

export const RunbookStepper: React.FC<RunbookStepperProps> = ({ steps, onExecuteRollback }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">Execution Progress</h3>
        {onExecuteRollback && (
          <Button variant="danger" size="sm" onClick={onExecuteRollback} className="text-xs">
            Emergency Rollback
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {steps.map((step, i) => (
          <div key={step.id} className="relative flex gap-6">
            <div className="flex flex-col items-center">
              <div className={`z-10 w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                activeStep > i ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" :
                activeStep === i ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 scale-110" :
                "bg-slate-100 dark:bg-gray-700 text-slate-400"
              }`}>
                {activeStep > i ? <CheckCircle2 size={20} /> : 
                 activeStep === i ? <Play size={20} className="animate-pulse" /> : 
                 <Circle size={20} />}
              </div>
              {i !== steps.length - 1 && (
                <div className={`w-0.5 h-12 my-2 rounded-full ${activeStep > i ? "bg-emerald-500" : "bg-gray-200 dark:bg-gray-700"}`} />
              )}
            </div>

            <div className={`flex-1 transition-all duration-300 ${activeStep === i ? "translate-x-2" : ""}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`font-bold ${activeStep === i ? "text-indigo-600 dark:text-indigo-400" : ""}`}>
                  {step.title}
                </span>
                <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-slate-100 dark:bg-gray-700 text-slate-500">
                  {step.actionType}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {step.description}
              </p>
              
              {activeStep === i && (
                <div className="mt-4 flex gap-2">
                  <Button size="sm" onClick={() => setActiveStep(i + 1)}>
                    Mark Step Complete
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
