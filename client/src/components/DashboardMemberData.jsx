"use client";
import { useState } from "react";
// db
import { attendanceRecords, attendanceSessions, members } from "@/db";

export default function DashboardMemberData() {
  //Member Data
  //// Attendance part 1
  const userSelectsYears = [
    ...new Set(attendanceSessions.map((session) => session.date.getFullYear())),
  ].sort((first, second) => first - second);
  //Attendance part 2
  const [sessionYear, setSessionYear] = useState(userSelectsYears.at(-1) ?? "");
  const handleYearChange = (e) => {
    const selectedYear = Number(e.target.value);
    const firstSessionInYear = attendanceSessions.find(
      (session) => session.date.getFullYear() === selectedYear,
    );

    setSessionYear(selectedYear);
    setSessionName(firstSessionInYear?.name ?? "");
  };
  const getSessionOptions = attendanceSessions.filter((session) => {
    return session.date.getFullYear() === sessionYear;
  });
  //Attendance part 3
  const [sessionName, setSessionName] = useState(
    attendanceSessions[attendanceSessions.length - 1].name,
  );
  function handleSessionChange(e) {
    setSessionName(e.target.value);
  }
  const passId = attendanceSessions.findIndex(
    (session) => session.name === sessionName,
  );
  const sessionAttendance = attendanceRecords
    .filter((record) => record.sessionId === passId)
    .filter((record) => {
      if (record.status === "present" || record.status === "late") {
        return record;
      }
    }).length;

  //// Attendance Rate(%)
  ///// Formula: (members * sessions) = slots --> (attended/slots)*100
  const getAttendanceSlots = members.length * attendanceSessions.length;
  const getAttended = attendanceRecords.filter((record) => {
    if (record.status === "present" || record.status === "late") {
      return record;
    }
  }).length;
  const getPercentage = Math.floor((getAttended / getAttendanceSlots) * 100);

  return (
    <>
      <div className="w-full h-full py-2 px-4 max-h-50 col-span-3 text-center content-end">
        <select
          id="year_selecter"
          placeholder="year"
          value={sessionYear}
          onChange={handleYearChange}
        >
          {userSelectsYears.map((year) => {
            return (
              <option key={year} value={year}>
                {year}
              </option>
            );
          })}
        </select>
        <select
          id="session_selecter"
          placeholder="Select a year"
          value={sessionName}
          onChange={handleSessionChange}
        >
          {getSessionOptions.map((x) => {
            return (
              <option key={x.id} value={x.name}>
                {x.name}
              </option>
            );
          })}
        </select>
      </div>
      <div className="w-full h-full py-5 px-4 bg-white text-zinc-900 font-bold text-center text-2xl border-2 rounded-2xl border-zinc-500">
        <h3>Total Members</h3>
        <div>
          <p className="font-bold">{members.length}</p>
        </div>
      </div>
      <div className="w-full h-full py-5 px-4 bg-white text-zinc-900 font-bold text-center text-2xl border-2 rounded-2xl border-zinc-500">
        <h3>
          Attendance:{" "}
          <span className="text-xl text-emerald-600">{sessionName}</span>
        </h3>
        <div>
          <p>
            {sessionAttendance}/{members.length}
          </p>
        </div>
      </div>
      <div className="w-full h-full py-5 px-4 bg-white text-zinc-900 font-bold text-center text-2xl border-2 rounded-2xl border-zinc-500">
        <h3>Attendance Rate</h3>
        <div>
          <p>{getPercentage}%</p>
        </div>
      </div>
      {/* TO BE ADDED */}
      {/* <div className="w-full h-full py-5 px-4 col-span-3 bg-white text-zinc-900 font-bold text-center text-2xl border-2 rounded-2xl border-zinc-500"></div> */}
    </>
  );
}
