import { members } from "@/db";
import { Link } from "@mui/material";

export default async function Member({ params }) {
  const { id } = await params;

  const memDetails = {
    name: members[id].firstName + " " + members[id].lastName,
    memNum: members[id].memberNumber,
    id: members[id].id,
    email: members[id].email,
    phone: members[id].phone,
    joinedDate: members[id].joinedDate,
  };

  return (
    <main>
      <Link href={"/members"}>Back to Members</Link>
      <p>Member Name: {memDetails.name}</p>
      <p>Member Id: {memDetails.memNum}</p>
      <p>Member email: {memDetails.email}</p>
      <p>Member phone: {memDetails.phone}</p>
      <p>Joined: {memDetails.joinedDate.toISOString().slice(0, 10)}</p>
      <a href={`/members/${members[id].id}/edit`}>Edit Member</a>
      <button>Delete Member</button>
    </main>
  );
}
