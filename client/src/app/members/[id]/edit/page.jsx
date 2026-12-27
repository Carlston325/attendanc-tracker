"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { members } from "@/db";

export default function EditMemberPage() {
  const { id } = useParams();
  const matchingMember = members.find((item) => item.id === Number(id));
  const [member, setMember] = useState(matchingMember);
  const [saved, setSaved] = useState(false);

  if (!member) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">Member not found</h1>
        <Link className="mt-4 inline-block text-emerald-600" href="/members">
          Back to Members
        </Link>
      </main>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  function updateMember(field, value) {
    setSaved(false);
    setMember((currentMember) => ({
      ...currentMember,
      [field]: value,
    }));
  }

  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <div>
        <Link className="text-emerald-600" href={`/members`}>
          Go to Members
        </Link>
        {" | "}
        <Link className="text-emerald-600" href={`/members/${member.id}`}>
          Member Details
        </Link>
      </div>

      <h1 className="mt-6 mb-6 text-3xl font-bold">Edit Member</h1>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2">
          First name
          <input
            required
            className="rounded-md border px-3 py-2 invalid:border-red-800 invalid:text-red-400"
            value={member.firstName}
            onChange={(event) => updateMember("firstName", event.target.value)}
          />
        </label>

        <label className="grid gap-2">
          Last name
          <input
            className="rounded-md border px-3 py-2 invalid:border-red-800"
            value={member.lastName}
            onChange={(event) => updateMember("lastName", event.target.value)}
          />
        </label>

        <label className="grid gap-2">
          Email
          <input
            className="rounded-md border px-3 py-2 invalid:border-red-800"
            type="email"
            value={member.email}
            onChange={(event) => updateMember("email", event.target.value)}
          />
        </label>

        <label className="grid gap-2">
          Phone
          <input
            className="rounded-md border px-3 py-2 invalid:border-red-800"
            value={member.phone}
            onChange={(event) => updateMember("phone", event.target.value)}
          />
        </label>

        <label className="grid gap-2">
          Member number
          <input
            disabled
            className="rounded-md border px-3 py-2"
            value={member.memberNumber}
            onChange={(event) =>
              updateMember("memberNumber", event.target.value)
            }
          />
        </label>

        {saved && (
          <p className="rounded-md bg-emerald-50 px-3 py-2 text-emerald-700">
            Member changes saved.
          </p>
        )}

        <button
          className="mt-2 rounded-md bg-emerald-700 px-4 py-3 font-semibold text-white"
          type="submit"
        >
          Save Changes
        </button>
      </form>
    </main>
  );
}
