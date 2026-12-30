"use client";

import { Link } from "@mui/material";
import { members } from "@/db";
import { useState } from "react";
import MemberDirectory from "@/components/MemberDirectory";

export default function CreateRecord() {
  const [saved, setSaved] = useState(false);
  const [session, setSession] = useState("");

  function handleSessionChange(e) {
    const { value, name } = e.target;

    setSaved(false);
    setSession((preValue) => ({
      ...preValue,
      [name]: value,
    }));
  }

  function handleSubmit(event, info) {
    event.preventDefault();
    // Send New Member from here to backend (database)
    console.log(newMember);
    setSaved(true);
  }

  return (
    <main className="gap-6 flex flex-col flex-1 w-full items-center justify-between py-20 px-14 bg-white dark:bg-black sm:items-start">
      <div className="w-full grid grid-cols-2 grid-rows-2 gap-2 items-center justify-around">
        <h2 className="w-full row-start-1 col-start-1 col-end-3 text-center">
          Create New Attendance Record
        </h2>
        <Link
          className="w-full row-start-2 col-start-1 text-start"
          href="/attendance"
        >
          Back to Attendance
        </Link>
        <Link
          className="w-full row-start-2 col-start-2 text-end"
          href="/attendance/history"
        >
          View History
        </Link>
      </div>
      <form className="w-full grid gap-4" onSubmit={handleSubmit}>
        <label htmlFor="name" className="grid gap-2 w-full">
          Enter Session Name:
          <input
            placeholder="Session Name"
            required
            className="rounded-md border px-3 py-2"
            type="text"
            name="name"
            onChange={handleSessionChange}
          />
        </label>

        <label className="grid gap-2">
          Date:
          <input
            placeholder="Enter Date"
            required
            className="rounded-md border px-3 py-2"
            type="date"
            name="date"
            onChange={handleSessionChange}
          />
        </label>

        <div className="w-full flex gap-2">
          <label htmlFor="startTime" className="grid gap-2 w-full">
            Start Time:
            <input
              placeholder="Select Session Start Time"
              required
              className="rounded-md border px-3 py-2"
              type="time"
              name="startTime"
              onChange={handleSessionChange}
            />
          </label>

          <label className="grid gap-2 w-full">
            End Time
            <input
              placeholder="Select Session End Time"
              required
              className="rounded-md bo rder px-3 py-2"
              type="time"
              name="email"
              onChange={handleSessionChange}
            />
          </label>
        </div>
        {session && <p>{session.name}</p>}
        <div>
          <label>Select Member</label>
          <MemberDirectory members={members} />
        </div>

        {saved && (
          <p className="rounded-md bg-emerald-50 px-3 py-2 text-emerald-700">
            Member changes saved.
          </p>
        )}
        <div className="w-full flex gap-2 items-center ">
          <Link
            className="w-full mt-2 px-4 py-3 rounded-md bg-white font-semibold text-emerald-700 text-center hover:bg-white/90"
            href={`/attendance`}
          >
            Cancel
          </Link>
          <button
            className="w-full mt-2 px-4 py-3 rounded-md bg-emerald-600 font-semibold text-white hover:cursor-pointer hover:bg-emerald-700"
            type="submit"
          >
            Save Attendance
          </button>
        </div>
      </form>
    </main>
  );
}
