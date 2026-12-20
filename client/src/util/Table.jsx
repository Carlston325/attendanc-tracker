import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function BasicTable(data) {
  function createData(
    id,
    firstName,
    lastName,
    email,
    phone,
    memberNumber,
    joinedDate,
  ) {
    return { id, firstName, lastName, email, phone, memberNumber, joinedDate };
  }

  const memberData = data.members.map((member) => {
    return createData(
      member.id,
      member.firstName,
      member.lastName,
      member.email,
      member.phone,
      member.memberNumber,
      member.joinedDate,
    );
  });

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell align="right">Member Id</TableCell>
            <TableCell align="right">Email</TableCell>
            <TableCell align="right">Phone</TableCell>
            <TableCell align="right">Joined Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {memberData.map((d) => (
            <TableRow
              key={d.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {d.firstName} {d.lastName}
              </TableCell>
              <TableCell align="right">
                {d.id} | {d.memberNumber}
              </TableCell>
              <TableCell align="right">{d.email}</TableCell>
              <TableCell align="right">{d.phone}</TableCell>
              <TableCell align="right">
                {d.joinedDate.toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
