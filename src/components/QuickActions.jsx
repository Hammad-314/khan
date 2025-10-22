import React from "react";
import { Button } from "./ui/button";
import { CheckCircle, AlertTriangle, UserX } from "lucide-react";
import { Badge } from "./ui/badge";

export default function QuickActions() {
  const actions = [
    {
      label: "Approve Products",
      icon: CheckCircle,
      bg: "bg-green-100 dark:bg-green-950",
      textColor: "text-green-600",
      count: 12,
      badge: "12",
      variant: "positive"
    },
    {
      label: "View Flagged Auctions",
      icon: AlertTriangle,
      bg: "bg-orange-100 dark:bg-orange-950",
      textColor: "text-orange-600",
      count: 5,
      badge: "5",
      variant: "destructive"
    },
    {
      label: "Suspend Users",
      icon: UserX,
      bg: "bg-red-100 dark:bg-red-950",
      textColor: "text-red-600",
      count: 3,
      badge: "3",
      variant: "secondary"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      {actions.map((action, idx) => {
        const Icon = action.icon;
        return (
          <Button
            key={idx}
            variant="outline"
            className="w-full justify-start gap-3 h-auto py-4"
          >
            <div className={`w-10 h-10 ${action.bg} rounded-lg flex items-center justify-center`}>
              <Icon className={`h-5 w-5 ${action.textColor}`} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm">{action.label}</p>
              <p className="text-xs text-gray-500">{action.count} pending</p>
            </div>
            <Badge variant={action.variant}>{action.badge}</Badge>
          </Button>
        );
      })}
    </div>
  );
}
