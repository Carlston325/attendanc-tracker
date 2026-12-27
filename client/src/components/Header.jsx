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
    "/attendance": "Attendance",
    "/reports": "Reports",
    "/users": "Profile",
  };

  const pathSegments = pathname.split("/").filter(Boolean);
  const parentPath = pathSegments.length > 1 ? `/${pathSegments[0]}` : pathname;
  const title = titles[pathname] ?? titles[parentPath] ?? "Attendance Tracker";
  const selectedNavigationPath = titles[pathname] ? pathname : parentPath;

  return (
    <header className="flex items-center justify-between border-b p-4">
      <h1 className="text-5xl text-shadow-sm/100 text-shadow-emerald-500 font-bold max-sm:text-xl font-mono">
        {title}
      </h1>

      {title !== "Dashboard" && (
        <select
          className="rounded-md border border-zinc-500 shadow-sm shadow-emerald-500 px-3 py-2 text-emerald-500 hover:cursor-pointer"
          value={selectedNavigationPath}
          onChange={handleNavigation}
        >
          <option className="text-black hover:cursor-pointer" value="/">
            Dashboard
          </option>
          <option className="text-black hover:cursor-pointer" value="/members">
            Members
          </option>
          <option
            className="text-black hover:cursor-pointer"
            value="/attendance"
          >
            Attendance
          </option>
          <option className="text-black hover:cursor-pointer" value="/reports">
            Reports
          </option>
          <option className="text-black hover:cursor-pointer" value="/users">
            Profile
          </option>
        </select>
      )}
    </header>
  );
}
