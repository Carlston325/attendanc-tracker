"use client";

import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  function handleNavigation(event) {
    router.push(event.target.value);
  }

  const titles = {
    "/": "Dashboard",
    "/login": "Login",
    "/register": "Register",
    "/dashboard": "Dashboard",
    "/members": "Members",
    "/add-members": "Add Members",
    "/member-details": "Member Details",
    "/attendance": "Attendance",
    "/attendance-history": "Attendance History",
    "/reports": "Reports",
  };

  return (
    <header className="flex items-center justify-between border-b p-4">
      <h1 className="text-5xl text-shadow-sm/100 text-shadow-emerald-500 font-bold max-sm:text-xl font-mono">
        {titles[pathname] || "Attendance Tracker"}
      </h1>

      {titles[pathname] !== "Dashboard" && (
        <select
          className="rounded-md border border-zinc-500 shadow-sm shadow-emerald-500 px-3 py-2 text-emerald-500"
          value={pathname}
          onChange={handleNavigation}
        >
          <option className="text-black" value="/">
            Dashboard
          </option>
          <option className="text-black" value="/members">
            Members
          </option>
          <option className="text-black" value="/attendance">
            Attendance
          </option>
          <option className="text-black" value="/attendance-history">
            Attendance History
          </option>
          <option className="text-black" value="/reports">
            Reports
          </option>
          <option className="text-black" value="/users">
            Profile
          </option>
        </select>
      )}
    </header>
  );
}
