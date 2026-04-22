import type { ReactNode } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { logout } from "@/app/actions/auth";

type ClinicLayoutProps = { children: ReactNode };

export default async function ClinicLayout({ children }: ClinicLayoutProps) {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <nav className="w-full border-b bg-card px-4 py-3 md:w-56 md:border-b-0 md:border-r md:px-0 md:py-6">
        <div className="mb-4 hidden px-4 md:block">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Clinic</span>
        </div>
        <ul className="flex flex-row gap-1 md:flex-col">
          <li>
            <Link
              href="/dashboard"
              className="block rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/agents"
              className="block rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Agents
            </Link>
          </li>
          <li>
            <Link
              href="/appointments"
              className="block rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Appointments
            </Link>
          </li>
        </ul>
        {session?.user && (
          <div className="mt-auto hidden px-4 pt-6 md:block">
            <p className="text-xs text-muted-foreground">{session.user.name}</p>
            <form action={logout}>
              <button type="submit" className="mt-1 text-xs text-primary hover:underline">
                Sign out
              </button>
            </form>
          </div>
        )}
      </nav>
      <main className="flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
