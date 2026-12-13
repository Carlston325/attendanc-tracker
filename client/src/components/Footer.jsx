export default function Footer({ children }) {
  return (
    <footer>
      {<p>&copy; {new Date().getFullYear()} Attendance Tracker</p>}
    </footer>
  );
}

