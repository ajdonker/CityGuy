import { Clock3, LoaderCircle, CheckCircle2 } from "lucide-react";

import type { Report } from "../types";

interface StatusBadgeProps {
  status: Report["status"];
}

const statusConfig = {
  submitted: {
    label: "Submitted",
    icon: Clock3,
    className: "bg-primary-soft text-primary",
  },

  "in-progress": {
    label: "In progress",
    icon: LoaderCircle,
    className: "bg-warning-soft text-warning",
  },

  resolved: {
    label: "Resolved",
    icon: CheckCircle2,
    className: "bg-success-soft text-success",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  const Icon = config.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        rounded px-2 py-1
        text-xs font-medium
        ${config.className}
      `}
    >
      <Icon size={14} />

      {config.label}
    </span>
  );
}
