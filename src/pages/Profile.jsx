import { useState } from "react";

export default function Profile() {
  const [form, setForm] = useState({ name: "", email: "", city: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.city) {
      alert("Please fill all fields");
      return;
    }
    alert("Profile saved successfully!");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-6 bg-white rounded-2xl shadow-md w-96">
        <h2 className="text-xl font-bold mb-4 text-center">Complete Your Profile</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="name" placeholder="Full Name" onChange={handleChange} className="border p-2 rounded w-full" />
          <input name="email" placeholder="Email Address" onChange={handleChange} className="border p-2 rounded w-full" />
          <input name="city" placeholder="City" onChange={handleChange} className="border p-2 rounded w-full" />
          <button className="bg-purple-600 text-white p-2 w-full rounded hover:bg-purple-700">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
