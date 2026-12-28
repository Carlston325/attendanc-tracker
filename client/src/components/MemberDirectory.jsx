"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import Table from "@/util/Table";

export default function MemberDirectory({ members }) {
  const titles = {
    "/members": "Members",
    "/attendance": "Attendance",
  };
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);
  const parentPath = pathSegments.length > 1 ? `/${pathSegments[0]}` : pathname;
  const title = titles[pathname] ?? titles[parentPath];

  const [query, setQuery] = useState("");

  const filteredMembers = members.filter((member) => {
    const searchableText = [
      member.firstName,
      member.lastName,
      member.memberNumber,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query.trim().toLowerCase());
  });

  return (
    <>
      {/* Members Page */}
      {title === "Members" && (
        <>
          <input
            id="memberSearchBar"
            className="w-full row-start-1 row-end-2 col-start-1 bg-white p-2 text-emerald-600"
            placeholder="Member Search"
            onChange={(event) => setQuery(event.target.value)}
          />
          <Table members={filteredMembers ? filteredMembers : members} />
        </>
      )}
      {/* Attendance Page */}
      {title === "Attendance" && (
        <>
          <input
            id="memberSearchBar"
            className="w-full row-start-1 row-end-2 col-start-1 bg-white p-2 text-emerald-600"
            placeholder="Member Search"
            onChange={(event) => setQuery(event.target.value)}
          />
          <Table members={filteredMembers && filteredMembers} />
        </>
      )}
    </>
  );
}
