//db
import { attendanceRecords, attendanceSessions, members } from "@/db";
//components
import AttendanceChart from "@/components/AttendanceChart";
import Link from "next/link";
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

//Member Data
//// Total Members
const totalMembers = members.length;
//// Attendance
////// User chooses session.
// -> Check year input from user (DONE)
// -> Give all the sessions from that year for selection (Working)
// -> Get users input of session
// -> get session by attendanceSessions.name
const getSessionId = attendanceSessions.length - 1;
const sessionAttendance = attendanceRecords
  .filter((record) => record.sessionId === getSessionId)
  .filter((record) => {
    if (record.status === "present" || record.status === "late") {
      return record;
    }
  }).length;

const sessionName = "Session 7";

//year
const eachSessionYear = [
  ...new Set(attendanceSessions.map((session) => session.date.getFullYear())),
];

//// Attendance Rate(%)
///// Formula: (members * sessions) = slots --> (attended/slots)*100
const getAttendanceSlots = totalMembers * attendanceSessions.length;
const getAttended = attendanceRecords.filter((record) => {
  if (record.status === "present" || record.status === "late") {
    return record;
  }
}).length;
const getPercentage = Math.floor((getAttended / getAttendanceSlots) * 100);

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

export default function Home() {
  // console.log(eachSessionYear);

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
      <div className="w-4/5 h-screen p-4 flex flex-col gap-4 justify-between overflow-y-auto">
        <div>
          <h2 className="text-emerald-600 font-bold mb-4 text-center">
            Member Data
          </h2>

          {/* 
            FEATURE (Create branch): 
            - Have a dropdown to select values like max, 6 months, 
              3 months, 1 month, 1 week.
            - Allow's to see data from various ranges.
            - Have to edit code to calculate accordingly to the values.
          */}

          <div className="grid grid-cols-3 grid-row-2 gap-4">
            <div className="w-full bg-white text-zinc-900 font-bold text-center text-2xl p-8 border-2 rounded-2xl border-zinc-500">
              <h3>Total Members</h3>
              <div>
                <p className="font-bold">{totalMembers}</p>
              </div>
            </div>
            <div className="w-full bg-white text-zinc-900 font-bold text-center text-2xl p-8 border-2 rounded-2xl border-zinc-500">
              <h3>
                Attendance:{" "}
                <span className="text-xl text-emerald-600">{sessionName}</span>
              </h3>
              {/* 
                FEATURE (Create branch): 
                - Be able to change session 
                (Last Session === most recent [session.length - 1])
                Map the remaining according to year (keeps it to 12 sessions)
              */}
              <div>
                <select placeholder="year">
                  {eachSessionYear.map((year) => {
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
                <select>
                  <option>{/* Session by year slected ny user */}</option>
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
          </div>
        </div>
        <div>
          {/* Chart or graph showing attendance trends */}
          <AttendanceChart data={attendanceData} />
        </div>
        <div>
          <h2 className="text-emerald-600 font-bold mb-4 text-center">
            Recent Attendance
          </h2>
          <div>
            {/* forEach here showing recent attendance records (first 5 with a show more... to expand) */}
          </div>
        </div>
      </div>
    </main>
  );
}
