import React from "react";
import { Badge } from "./ui/Badge";

interface StatusBadgeProps {
  status: string;
  type?: "status" | "severity";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type = "status" }) => {
  const getSeverityVariant = (s: string) => {
    switch (s.toUpperCase()) {
      case "CRITICAL": return "danger";
      case "HIGH": return "warning";
      case "MEDIUM": return "info";
      default: return "neutral";
    }
  };

  const getStatusVariant = (s: string) => {
    switch (s.toUpperCase()) {
      case "OPEN": return "danger";
      case "INVESTIGATING": return "warning";
      case "RESOLVED": return "success";
      default: return "neutral";
    }
  };

  return (
    <Badge variant={type === "severity" ? getSeverityVariant(status) : getStatusVariant(status)}>
      {status}
    </Badge>
  );
};
