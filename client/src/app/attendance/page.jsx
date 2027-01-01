import { Link } from "@mui/material";
import ChecklistIcon from "@mui/icons-material/Checklist";
import HistoryIcon from "@mui/icons-material/History";

export default function Attendance() {
  const divStyle = {
    width: "100%",
    height: "100%",
    padding: "20px",
    display: "flex",
    alignItems: "center",
    border: "solid 2px white",
    borderRadius: "5px",
    textAlign: "center",
  };

  return (
    <main className="w-full h-svh gap-6 grid grid-cols-2 grid-rows-4 items-center justify-between py-20 px-14 bg-white dark:bg-black sm:items-start">
      <div className="size-full pb-4 flex justify-center items-end col-start-1 col-end-3 row-start-1 row-end-2">
        <h3 className="text-center">
          Create Attendance Sessions and Manage Existing Records
        </h3>
      </div>
      <Link
        style={divStyle}
        className="row-start-2 row-end-4"
        href="/attendance/create-record"
      >
        <div className="w-full">
          <ChecklistIcon /> Create A Record
        </div>
      </Link>
      <Link
        style={divStyle}
        className="row-start-2 row-end-4"
        href="/attendance/history"
      >
        <div className="w-full">
          <HistoryIcon /> Attendance History
        </div>
      </Link>
    </main>
  );
}
