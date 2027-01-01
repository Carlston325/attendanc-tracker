"use client";

import { Link } from "@mui/material";
import { members, attendanceSessions } from "@/db";
import { useState } from "react";
import MemberDirectory from "@/components/MemberDirectory";

export default function CreateRecord() {
  // Session Creation
  const [sessionInfo, setSessionInfo] = useState({
    name: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [sessionCreated, setSessionCreated] = useState(false);
  function handleSessionCreationSubmit(event) {
    event.preventDefault();
    console.log("Session Info:", sessionInfo);
    setSessionCreated(true);
  }

  // Save Attendance Record
  const [saved, setSaved] = useState(false);

  function handleSubmit(event, info) {
    event.preventDefault();
    // Send New Member from here to backend (database)

    setSaved(true);
  }

  return (
    <main className="gap-2 flex flex-col flex-1 w-full h-screen items-center justify-center py-20 px-14 bg-white dark:bg-black sm:items-start">
      <h2 className="w-full p-2 row-start-1 col-start-1 col-end-3 text-center">
        Create New Attendance Record
      </h2>
      <div className="w-full h-full grid grid-cols-2 gap-2 items-center justify-around">
        <Link className="w-full col-start-1 text-start" href="/attendance">
          Back to Attendance
        </Link>
        <Link
          className="w-full col-start-2 text-end"
          href="/attendance/history"
        >
          View History
        </Link>
      </div>

      {!sessionCreated && (
        <form
          onSubmit={handleSessionCreationSubmit}
          className="w-full h-dvh grid gap-6 content-start"
        >
          <label className="grid gap-2">
            Enter Session Name:
            <input
              placeholder="Enter Session Name"
              required
              className="rounded-md border px-3 py-2"
              type="text"
              name="sessionName"
              onChange={(e) =>
                setSessionInfo({ ...sessionInfo, name: e.target.value })
              }
            />
          </label>
          <label className="grid gap-2">
            Session Date:
            <input
              placeholder="Select Session Date"
              required
              className="rounded-md border px-3 py-2"
              type="date"
              name="createdDate"
              onChange={(e) =>
                setSessionInfo({ ...sessionInfo, date: e.target.value })
              }
            />
          </label>
          <label className="grid gap-2">
            Start Time:
            <input
              placeholder="Select Session Start Time"
              required
              className="rounded-md border px-3 py-2"
              type="time"
              name="startTime"
              onChange={(e) =>
                setSessionInfo({ ...sessionInfo, startTime: e.target.value })
              }
            />
          </label>
          <label className="grid gap-2">
            End Time:
            <input
              placeholder="Select Session End Time"
              required
              className="rounded-md border px-3 py-2"
              type="time"
              name="endTime"
              onChange={(e) =>
                setSessionInfo({ ...sessionInfo, endTime: e.target.value })
              }
            />
          </label>
          <button
            className="w-full mt-2 px-4 py-3 rounded-md bg-emerald-600 font-semibold text-white hover:text-shadow-zinc hover:text-shadow-xs/90 hover:cursor-pointer hover:bg-emerald-700"
            type="submit"
          >
            Create Session
          </button>
        </form>
      )}
      {sessionCreated && (
        <form
          className="w-full h-dvh grid gap-6 content-start"
          onSubmit={handleSubmit}
        >
          <>
            <button
              className="w-full mt-2 px-4 py-3 rounded-md bg-emerald-600 font-semibold text-white hover:text-shadow-zinc hover:text-shadow-xs/90 hover:cursor-pointer hover:bg-emerald-700"
              type="button"
              onClick={() => setSessionCreated(false)}
            >
              Edit Session Info
            </button>
            <div className="w-full h-max static">
              <label>Select Member</label>
              <MemberDirectory members={members} passedSession={sessionInfo} />
            </div>
            {saved && (
              <p className="rounded-md bg-emerald-50 px-3 py-2 text-emerald-700">
                Member changes saved.
              </p>
            )}
            <div className="w-full h-max static flex gap-2 items-center ">
              <Link
                className="w-full mt-2 px-4 py-3 rounded-md bg-white font-semibold text-emerald-700 text-center hover:bg-white/90"
                href={`/attendance`}
              >
                Cancel
              </Link>
              <button
                className="w-full mt-2 px-4 py-3 rounded-md bg-emerald-600 font-semibold text-white hover:text-shadow-zinc hover:text-shadow-xs/90 hover:cursor-pointer hover:bg-emerald-700"
                type="submit"
              >
                Save Attendance
              </button>
            </div>
          </>
        </form>
      )}
    </main>
  );
}
