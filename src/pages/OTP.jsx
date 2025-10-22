import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.length === 4) {
      navigate("/profile");
    } else {
      alert("Enter 4-digit OTP");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-6 bg-white rounded-2xl shadow-md w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Enter OTP</h2>
        <form onSubmit={handleVerify}>
          <input
            type="text"
            maxLength={4}
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border p-2 rounded w-full mb-4 text-center"
          />
          <button className="bg-green-600 text-white p-2 w-full rounded hover:bg-green-700">
            Verify
          </button>
        </form>
      </div>
    </div>
  );
}
