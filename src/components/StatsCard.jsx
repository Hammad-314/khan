import React from "react";

export const StatsCard = ({ title, value, change, changeType, icon: Icon, iconColor }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold">{value}</p>
        {change && (
          <p className={`text-xs ${changeType === "positive" ? "text-green-500" : "text-red-500"}`}>
            {change}
          </p>
        )}
      </div>
      {Icon && (
        <div className={`text-3xl p-2 rounded ${iconColor}`}>
          <Icon />
        </div>
      )}
    </div>
  );
};
