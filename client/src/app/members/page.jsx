import { Link } from "@mui/material";

import { members } from "@/db";
import MemberDirectory from "@/components/MemberDirectory";

export default function MembersPage() {
  return (
    <main className="gap-6 flex flex-col h-screen w-full items-center py-20 px-14 bg-white dark:bg-black sm:items-start">
      <div className="w-full grid grid-row-2 grid-cols-2 gap-5 items-center">
        <Link
          className="w-full row-start-1 row-end-2 col-start-2 px-4 text-end text-emerald-600!"
          href="/members/add"
          variant="text"
        >
          + Add Member
        </Link>

        <MemberDirectory members={members} isFor="membersPage" />
      </div>
    </main>
  );
}
