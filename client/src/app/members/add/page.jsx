"use client";
import Link from "next/link";
import { useState } from "react";

export default function AddMembersPage() {
  const [newMember, setNewMember] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    joinedDate: "",
  });

  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    const { value, name } = e.target;

    setSaved(false);
    setNewMember((preValue) => ({
      ...preValue,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Send New Member from here to backend (database)
    console.log(newMember);
    // setSaved(true);
  }

  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="mt-6 mb-6 text-3xl font-bold">Add Member</h1>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2">
          First name
          <input
            placeholder="Enter First Name"
            required
            className="rounded-md border px-3 py-2"
            type="text"
            name="firstName"
            onChange={handleChange}
          />
        </label>

        <label className="grid gap-2">
          Last name
          <input
            placeholder="Enter Last Name"
            required
            className="rounded-md border px-3 py-2"
            type="text"
            name="lastName"
            onChange={handleChange}
          />
        </label>

        <label className="grid gap-2">
          Email
          <input
            placeholder="Enter Email"
            required
            className="rounded-md border px-3 py-2"
            type="email"
            name="email"
            onChange={handleChange}
          />
        </label>

        <label className="grid gap-2">
          Phone
          <input
            placeholder="Enter Phone Number"
            required
            className="rounded-md border px-3 py-2"
            type="tel"
            name="phone"
            onChange={handleChange}
          />
        </label>

        <label className="grid gap-2">
          Date of Joining
          <input
            placeholder="Select Date"
            required
            className="rounded-md border px-3 py-2"
            type="date"
            name="joinedDate"
            onChange={handleChange}
          />
        </label>

        {saved && (
          <p className="rounded-md bg-emerald-50 px-3 py-2 text-emerald-700">
            Member changes saved.
          </p>
        )}
        <div className="w-full flex gap-2 items-center ">
          <Link
            className="w-full mt-2 px-4 py-3 rounded-md bg-white font-semibold text-emerald-700 text-center hover:bg-white/90"
            href={`/members`}
          >
            Cancel
          </Link>
          <button
            className="w-full mt-2 px-4 py-3 rounded-md bg-emerald-600 font-semibold text-white hover:cursor-pointer hover:bg-emerald-700"
            type="submit"
          >
            Save Changes
          </button>
        </div>
      </form>
    </main>
  );
}
