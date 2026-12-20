import { TextField, Button } from "@mui/material";

import Table from "@/util/Table";
import { members } from "@/db";

export default function MembersPage() {
  return (
    <main>
      <div className="flex justify-evenly">
        <div className="flex justify-center items-center">
          <p>Member Search</p>
          <TextField
            className="bg-zinc-600"
            id="standard-basic"
            label="Input name"
            variant="standard"
          />
        </div>
        <div>
          <Button variant="text">+ Add Member</Button>
        </div>
      </div>
      <div>
        <Table members={members} />
      </div>
    </main>
  );
}
