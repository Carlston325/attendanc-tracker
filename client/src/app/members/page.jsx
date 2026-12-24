import { TextField, Link } from "@mui/material";
import Table from "@/util/Table";
import { members } from "@/db";
import MemberSearch from "@/components/MemberSearch";

export default function MembersPage() {
  return (
    <main className="gap-6 flex flex-col h-screen w-full items-center py-20 px-14 bg-white dark:bg-black sm:items-start">
      <div className="w-full flex gap-10 items-center">
        <MemberSearch />

        <Link
          className="w-1/3 px-4 text-end text-emerald-600"
          href="/members/add"
          variant="text"
        >
          + Add Member
        </Link>
      </div>
      <div className="w-full">
        <Table members={members} />
      </div>
    </main>
  );
}
