//db
import { attendanceRecords, attendanceSessions, members } from "@/db";
//components
import Link from "next/link";
import DashboardMemberData from "@/components/DashboardMemberData";
import AttendanceChart from "@/components/AttendanceChart";
import DashboardRecentAttendance from "@/components/DashboardRecentAttendance";
//util
//svg
import BookIcon from "@mui/icons-material/Book";
import AssessmentIcon from "@mui/icons-material/Assessment";
import FlagIcon from "@mui/icons-material/Flag";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

// Sidebar
const navigation = [
  { name: "Members", href: "/members", svg: <BookIcon /> },
  { name: "Attendance", href: "/attendance", svg: <AssessmentIcon /> },
  { name: "Reports", href: "/reports", svg: <FlagIcon /> },
  { name: "Profile", href: "/users", svg: <AccountCircleIcon /> },
];

// Attendace Overview
const recentSessions = [...attendanceSessions]
  .sort((first, second) => second.date - first.date)
  .slice(0, 5)
  .reverse();

const attendanceData = recentSessions.map((session) => {
  const sessionRecords = attendanceRecords.filter(
    (record) => record.sessionId === session.id,
  );

  return {
    period: session.name,
    present: sessionRecords.filter((record) => record.status === "present")
      .length,
    absent: sessionRecords.filter((record) => record.status === "absent")
      .length,
    late: sessionRecords.filter((record) => record.status === "late").length,
  };
});

// Recent Session Attendance
const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const latestSession = [...attendanceSessions].sort(
  (first, second) => second.date - first.date,
)[0];
const recentSession = attendanceRecords.filter((record) => {
  const data = record.sessionId === latestSession.id;
  return data;
});

export default function Home() {
  console.log(recentSession);

  return (
    <main className="gap-6 flex flex-1 w-full items-center justify-between py-20 px-14 bg-white dark:bg-black sm:items-start">
      <div className="w-1/5 flex flex-col p-4 border-2 border-zinc-500 h-screen bg-zinc-900">
        <nav className="my-8 flex flex-col gap-6 items-stretch">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:bg-emerald-700 lg:flex lg:flex-row lg:text-start gap-1.5 w-full text-center text-lg text-md rounded-md px-4 py-2"
            >
              {item.svg} <p>{item.name}</p>
            </Link>
          ))}
        </nav>
      </div>
      <div className="w-4/5 h-screen p-4 pt-0 flex flex-col gap-4 justify-between overflow-y-auto">
        {/* MEMBER DATA */}
        <div className="h-full flex flex-col">
          <h2 className="text-emerald-600 font-bold mb-4 text-center ">
            Member Data
          </h2>
          <div className="w-full h-full mb-10 p-5 grid grid-cols-3 grid-row-3 gap-2 items-center">
            <DashboardMemberData />
          </div>
        </div>
        {/* ATTENDANCE OVERVIEW */}
        <div>
          <AttendanceChart data={attendanceData} />
        </div>
        {/* RECENT SESSION ATTENDANCE */}
        <div className="w-full">
          <table className="w-full">
            <caption className="text-3xl text-emerald-600 font-bold mb-4 text-center">
              Last Session Attendance
            </caption>
            <thead>
              <tr>
                <th scope="col">Member</th>
                <th scope="col">Session</th>
                <th scope="col">Time</th>
                <th scope="col">Attendance</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentSession.map((session) => {
                return (
                  <>
                    <tr>
                      <th key={"member" + session.id} scope="row">
                        {members[session.memberId].firstName}
                      </th>
                      <td key={"session" + session.id}>
                        {attendanceSessions[session.sessionId].name}
                      </td>
                      <td key={"time" + session.id}>
                        {attendanceSessions[session.sessionId].startTime} -
                        {attendanceSessions[session.sessionId].endTime}
                      </td>
                      <td key={"attendance" + session.id}>{session.status}</td>
                      <td key={"date" + session.id}>
                        {
                          dayNames[
                            JSON.stringify(
                              attendanceSessions[
                                session.sessionId
                              ].date.getDay(),
                            )
                          ]
                        }{" "}
                        |
                        {JSON.stringify(
                          attendanceSessions[session.sessionId].date.getDate(),
                        )}
                        /
                        {JSON.stringify(
                          attendanceSessions[session.sessionId].date.getMonth(),
                        )}
                        /
                        {JSON.stringify(
                          attendanceSessions[
                            session.sessionId
                          ].date.getFullYear(),
                        )}
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
