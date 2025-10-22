// src/pages/InvitePage.jsx
import React, { useState } from "react";
import ReferralTable from "./ReferralTable"; // ✅ default import

export default function InvitePage() {
  const [referralCode] = useState("BM-1234"); // Mock code
  const [totalInvites] = useState(5);
  const [earned] = useState(5); // $5 mock

  const copyLink = () => {
    navigator.clipboard.writeText(`https://bidmaster.com/signup?ref=${referralCode}`);
    alert("Referral link copied!");
  };

  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=Join%20BidMaster!%20Use%20my%20code%20${referralCode}`);
  };

  const shareTelegram = () => {
    window.open(`https://t.me/share/url?url=https://bidmaster.com&text=Use my code ${referralCode}`);
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Invite Friends</h1>

      {/* Referral Code Card */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold">Your Referral Code:</p>
          <p className="text-xl font-bold">{referralCode}</p>
        </div>
        <div className="space-x-2">
          <button onClick={copyLink} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Copy Link
          </button>
          <button onClick={shareWhatsApp} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            WhatsApp
          </button>
          <button onClick={shareTelegram} className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500">
            Telegram
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
          <p className="text-sm text-gray-500">Total Invites</p>
          <p className="text-xl font-bold">{totalInvites}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
          <p className="text-sm text-gray-500">Earned from Invites</p>
          <p className="text-xl font-bold">${earned}</p>
        </div>
      </div>

      {/* Referral Table */}
      <ReferralTable />
    </div>
  );
}
