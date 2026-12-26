"use client";

import { useState } from "react";

import Table from "@/util/Table";

export default function MemberDirectory({ members }) {
  const [query, setQuery] = useState("");

  const filteredMembers = members.filter((member) => {
    const searchableText = [
      member.firstName,
      member.lastName,
      member.memberNumber,
    ]
      .join(" ")
      .toLowerCase();

    console.log(searchableText.includes(query.trim().toLowerCase()));

    return searchableText.includes(query.trim().toLowerCase());
  });

  return (
    <>
      <input
        id="memberSearchBar"
        className="w-full row-start-1 row-end-2 col-start-1 bg-white p-2 text-emerald-600"
        placeholder="Member Search"
        onChange={(event) => setQuery(event.target.value)}
      />
      <Table members={filteredMembers} />
    </>
  );
}
