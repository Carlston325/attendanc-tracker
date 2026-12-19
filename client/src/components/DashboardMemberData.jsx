"use client";
import { useEffect, useEffectEvent, useState } from "react";
// db
import { attendanceRecords, attendanceSessions, members } from "@/db";

export default function DashboardMemberData() {
  //Member Data
  //// Attendance part 1
  const userSelectsYears = [
    ...new Set(attendanceSessions.map((session) => session.date.getFullYear())),
  ];
  //Attendance part 2
  const [sessionYear, setSessionYear] = useState(new Date().getFullYear());
  const handleYearChange = (e) => {
    setSessionYear(Number(e.target.value));
  };
  const getSessionOptions = attendanceSessions.filter((session) => {
    if (session.date.getFullYear() === sessionYear) {
      return [{ id: session.id, name: session.name }];
    }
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
        console.log(record);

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
      <div className="w-full bg-white text-zinc-900 font-bold text-center text-2xl p-8 border-2 rounded-2xl border-zinc-500">
        <h3>Total Members</h3>
        <div>
          <p className="font-bold">{members.length}</p>
        </div>
      </div>
      <div className="w-full bg-white text-zinc-900 font-bold text-center text-2xl p-8 border-2 rounded-2xl border-zinc-500">
        <h3>
          Attendance:{" "}
          <span className="text-xl text-emerald-600">{sessionName}</span>
        </h3>
        <div>
          <select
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
          <p>
            {sessionAttendance}/{members.length}
          </p>
        </div>
      </div>
      <div className="w-full bg-white text-zinc-900 font-bold text-center text-2xl p-8 border-2 rounded-2xl border-zinc-500">
        <h3>Attendance Rate</h3>
        <div>
          <p>{getPercentage}%</p>
        </div>
      </div>
      <div className="w-full bg-white text-zinc-900 font-bold text-center text-2xl p-8 border-2 rounded-2xl border-zinc-500"></div>
    </>
  );
}
