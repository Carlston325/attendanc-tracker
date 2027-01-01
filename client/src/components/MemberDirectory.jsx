"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import Table from "@/util/Table";

export default function MemberDirectory({ members }) {
  //Path
  const titles = {
    "/members": "Members",
    "/attendance": "Attendance",
  };
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);
  const parentPath = pathSegments.length > 1 ? `/${pathSegments[0]}` : pathname;
  const title = titles[pathname] ?? titles[parentPath];

  // Members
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

  //Attendance
  const [addMembers, setAddMembers] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);

  const attendanceSearchResults = members.filter((member) => {
    const searchableText = [
      member.firstName,
      member.lastName,
      member.memberNumber,
    ]
      .join(" ")
      .toLowerCase();

    return (
      addMembers.trim() &&
      searchableText.includes(addMembers.trim().toLowerCase()) &&
      !selectedMembers.some((selected) => selected.id === member.id)
    );
  });

  function addSelectedMember(member) {
    setSelectedMembers((currentMembers) => [...currentMembers, member]);
    setAddMembers("");
  }

  // Send Record to Backend
  const [sendRecord, setPassRecord] = useState({});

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
          {filteredMembers.length === 0 && (
            <p className="px-3 py-2">No matching members</p>
          )}
          <Table members={filteredMembers ? filteredMembers : members} />
        </>
      )}
      {/* Attendance Page */}
      {title === "Attendance" && (
        <>
          <input
            id="memberSearchBar"
            className="w-full row-start-1 row-end-2 col-start-1 bg-white p-2 text-emerald-600"
            placeholder="Search a member by name or number"
            value={addMembers}
            onChange={(event) => setAddMembers(event.target.value)}
          />
          {addMembers.trim() && (
            <div
              className="flex flex-col"
              role="listbox"
              aria-label="Matching members"
            >
              {attendanceSearchResults.length > 0 ? (
                attendanceSearchResults.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    className="px-3 py-2 text-left hover:bg-emerald-50"
                    onClick={() => addSelectedMember(member)}
                  >
                    {member.firstName} {member.lastName} — {member.memberNumber}
                  </button>
                ))
              ) : (
                <p className="px-3 py-2">No matching members</p>
              )}
            </div>
          )}
          <Table members={selectedMembers} />
        </>
      )}
    </>
  );
}
