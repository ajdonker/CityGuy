import { Clock3, LoaderCircle, CheckCircle2 } from "lucide-react";

import type { Report } from "../types";

interface StatusBadgeProps {
  status: Report["status"];
}

const statusConfig = {
  submitted: {
    label: "Submitted",
    icon: Clock3,
    className: "bg-blue-100 text-blue-800",
  },

  "in-progress": {
    label: "In progress",
    icon: LoaderCircle,
    className: "bg-amber-100 text-amber-800",
  },

  resolved: {
    label: "Resolved",
    icon: CheckCircle2,
    className: "bg-green-100 text-green-800",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  const Icon = config.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        rounded-full px-3 py-1
        text-xs font-medium
        ${config.className}
      `}
    >
      <Icon size={14} />

      {config.label}
    </span>
  );
}
