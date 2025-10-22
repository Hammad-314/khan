import React from "react";

export default function ReferralTable() {
  const mockData = [
    { referrer: "BM-1234", invitee: "BM-5678", reward: "$1", status: "Completed" },
    { referrer: "BM-1234", invitee: "BM-9012", reward: "$1", status: "Pending" },
  ];

  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full bg-white dark:bg-gray-800 rounded-xl shadow-md">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700">
            <th className="px-4 py-2 text-left">Referrer</th>
            <th className="px-4 py-2 text-left">Invitee</th>
            <th className="px-4 py-2 text-left">Reward</th>
            <th className="px-4 py-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {mockData.map((row, idx) => (
            <tr key={idx} className="border-b border-gray-200 dark:border-gray-700">
              <td className="px-4 py-2">{row.referrer}</td>
              <td className="px-4 py-2">{row.invitee}</td>
              <td className="px-4 py-2">{row.reward}</td>
              <td className="px-4 py-2">{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
