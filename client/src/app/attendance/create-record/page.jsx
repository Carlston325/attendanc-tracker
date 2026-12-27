"use client";
import { members } from "@/db";
import { useState } from "react";
import { Link } from "@mui/material";
import MemberDirectory from "@/components/MemberDirectory";

export default function CreateRecord() {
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
    <main>
      <h1>Record Attendance</h1>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2">
          Date:
          <input
            placeholder="Enter Date"
            required
            className="rounded-md border px-3 py-2"
            type="date"
            name="date"
          />
        </label>

        <div className="w-full flex gap-2">
          <label className="grid gap-2 w-full">
            Start Time:
            <input
              placeholder="Select Session Start Time"
              required
              className="rounded-md border px-3 py-2"
              type="time"
              name="startTime"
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
            />
          </label>
        </div>

        <div>
          <label>Select Member</label>
          <MemberDirectory members={members} isFor="recordAttendance" />
        </div>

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
            Save Attendance
          </button>
        </div>
      </form>
    </main>
  );
}
