import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BasicTable({ members }) {
  const titles = {
    "/members": "Members",
    "/attendance": "Attendance",
  };
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);
  const parentPath = pathSegments.length > 1 ? `/${pathSegments[0]}` : pathname;
  const title = titles[pathname] ?? titles[parentPath];

  function createData(id, name, email, phone, memberNumber, joinedDate) {
    return { id, name, email, phone, memberNumber, joinedDate };
  }

  const memberData = members.map((member) => {
    return createData(
      member.id,
      member.firstName + " " + member.lastName,
      member.email,
      member.phone,
      member.memberNumber,
      member.joinedDate,
    );
  });

  return (
    <TableContainer className="col-start-1 col-end-3" component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        {title === "Attendance" && (
          <>
            <TableHead>
              <TableRow>
                <TableCell>Selected Members</TableCell>
                <TableCell>Number</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {memberData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No members selected
                  </TableCell>
                </TableRow>
              ) : (
                memberData.map((d) => (
                  <TableRow
                    key={d.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {d.name}
                    </TableCell>
                    <TableCell align="left">{d.memberNumber}</TableCell>
                    <TableCell align="left">
                      <label for="status" className="flex gap-2">
                        Present
                        <input
                          id="presentStatusCheckbox"
                          name="status"
                          type="checkbox"
                          value="present"
                          onChange={(event) => console.log(event.target.value)}
                        />
                      </label>
                    </TableCell>
                    <TableCell align="left">
                      <label for="status" className="flex gap-2">
                        Late
                        <input
                          id="lateStatusCheckbox"
                          name="status"
                          type="checkbox"
                          value="late"
                          onChange={(event) => console.log(event.target.value)}
                        />
                      </label>
                    </TableCell>
                    <TableCell align="left">
                      <label for="status" className="flex gap-2">
                        Present
                        <input
                          id="absentStatusCheckbox"
                          name="status"
                          type="checkbox"
                          value="absent"
                          onChange={(event) => console.log(event.target.value)}
                        />
                      </label>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        )}

        {title === "Members" && (
          <>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell align="right">Member Id</TableCell>
                <TableCell align="right">Email</TableCell>
                <TableCell align="right">Phone</TableCell>
                <TableCell align="right">Joined Date</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {memberData.map((d) => (
                <TableRow
                  key={d.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {d.name}
                  </TableCell>
                  <TableCell align="right">{d.memberNumber}</TableCell>
                  <TableCell align="right">{d.email}</TableCell>
                  <TableCell align="right">{d.phone}</TableCell>
                  <TableCell align="right">
                    {d.joinedDate.toISOString().slice(0, 10)}
                  </TableCell>
                  <TableCell align="right">
                    <Link
                      href={`/members/${d.id}`}
                      className="text-emerald-600 hover:text-white hover:text-shadow-emerald-600 hover:text-shadow-sm"
                    >
                      View
                    </Link>
                    {" | "}
                    <Link
                      href={`/members/${d.id}/edit`}
                      className="text-emerald-600 hover:text-white hover:text-shadow-emerald-600 hover:text-shadow-sm"
                    >
                      Edit
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </>
        )}
      </Table>
    </TableContainer>
  );
}
