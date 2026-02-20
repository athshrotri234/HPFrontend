"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/visitors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Visitor registered successfully");
      e.target.reset();
    } else {
      alert("Error submitting form");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-96"
      >
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          HP Connect – Visitor Registration
        </h1>

        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          className="input"
        />

        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          className="input"
        />

        <input
          name="designation"
          placeholder="Designation"
          onChange={handleChange}
          className="input"
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="input"
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          className="input"
        />

        <input
          name="companyName"
          placeholder="Company Name"
          onChange={handleChange}
          className="input"
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="input"
        />

        <input
          name="host"
          placeholder="Host / Point of Contact"
          onChange={handleChange}
          className="input"
        />

        <input
          type="date"
          name="visitDate"
          onChange={handleChange}
          className="input"
        />

        <input
          type="time"
          name="checkInTime"
          onChange={handleChange}
          className="input"
        />

        <input
          name="purposeOfVisit"
          placeholder="Purpose of Visit"
          onChange={handleChange}
          className="input"
        />

        <textarea
          name="feedback"
          placeholder="Feedback (optional)"
          onChange={handleChange}
          className="input"
          rows={3}
        />

        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
        >
          Submit
        </button>
      </form>
    </main>
  );
}
