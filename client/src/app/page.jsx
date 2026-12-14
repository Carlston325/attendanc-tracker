import Link from "next/link";

const navigation = [
  { name: "Members", href: "/members" },
  { name: "Attendance", href: "/attendance" },
  { name: "Reports", href: "/reports" },
];

export default function Home() {
  return (
    <main className="flex flex-1 w-full items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      <div className="w-1/3 flex flex-col">
        <nav className="mb-8 flex flex-wrap items-center gap-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border px-4 py-2"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="w-2/3">
        <div>
          <h2>Member Data</h2>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <h3>Total Members</h3>
            </div>
            <div>
              <h3>Today&apos;s Attendance</h3>
            </div>
            <div>
              <h3>Attendance Rate</h3>
            </div>
            <div></div>
          </div>
        </div>
        <div>
          <h2>Attendance Overview</h2>
          <div>{/* Chart or graph showing attendance trends */}</div>
        </div>
        <div>
          <h2>Recent Attendance</h2>
          <div>
            {/* forEach here showing recent attendance records (first 5 with a show more... to expand) */}
          </div>
        </div>
      </div>
    </main>
  );
}
