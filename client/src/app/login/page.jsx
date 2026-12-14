import Link from "next/link";
import Form from "@/components/Form";

export default function RegisterPage() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-zinc-50 px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold text-emerald-700">
            Attendance Tracker
          </p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-950">
            Sign in to access your account
          </h1>
          <p className="mt-2 text-sm text-zinc-600">Sign in.</p>
        </div>

        <Form className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="space-y-5">
            <div>
              <label
                className="mb-2 block text-sm font-medium text-zinc-900"
                htmlFor="name"
              >
                Full name
              </label>
              <input
                className="h-11 w-full rounded-md border border-zinc-300 px-3 text-sm text-zinc-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Smith"
                required
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-zinc-900"
                htmlFor="email"
              >
                Email address
              </label>
              <input
                className="h-11 w-full rounded-md border border-zinc-300 px-3 text-sm text-zinc-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-zinc-900"
                htmlFor="password"
              >
                Password
              </label>
              <input
                className="h-11 w-full rounded-md border border-zinc-300 px-3 text-sm text-zinc-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                placeholder="At least 8 characters"
                required
              />
            </div>

            <button
              className="h-11 w-full rounded-md bg-emerald-700 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              type="submit"
            >
              Sign in
            </button>
          </div>
        </Form>

        <p className="mt-5 text-center text-sm text-zinc-600">
          Already have an account?{" "}
          <Link
            className="font-semibold text-emerald-700 hover:text-emerald-800"
            href="/register"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
