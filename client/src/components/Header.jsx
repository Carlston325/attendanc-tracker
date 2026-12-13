"use client";

import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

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
    <header>
      <h1>{titles[pathname] || "Attendance Tracker"}</h1>
    </header>
  );
}
