import Link from "next/link";
import { db } from "@/lib/db";

export default async function DashboardPage() {
  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  const [todaysSessions, recentAgents, totalAgents, openAilments, activeTherapies] = await Promise.all([
    db.appointment.findMany({
      where: { scheduledAt: { gte: startOfDay, lt: endOfDay } },
      orderBy: { scheduledAt: "asc" },
      include: { agent: { select: { id: true, name: true } } },
    }),
    db.agent.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    db.agent.count(),
    db.ailment.count({ where: { agent: { status: { not: "DISCHARGED" } } } }),
    db.ailmentTherapy.count(),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {today.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Patients on file" value={totalAgents} />
        <StatCard label="Open complaints" value={openAilments} />
        <StatCard label="Active therapies" value={activeTherapies} />
      </div>

      {/* Three-column grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's sessions */}
        <section className="rounded-lg border bg-card p-4">
          <h2 className="mb-3 font-semibold">Today's sessions</h2>
          {todaysSessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">No sessions today.</p>
          ) : (
            <ul className="space-y-2">
              {todaysSessions.map((appt) => (
                <li key={appt.id} className="text-sm">
                  <Link href={`/agents/${appt.agent.id}`} className="font-medium hover:underline">
                    {appt.agent.name}
                  </Link>
                  <span className="ml-2 text-muted-foreground">
                    {new Date(appt.scheduledAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/appointments" className="mt-3 block text-xs text-primary hover:underline">
            View all sessions →
          </Link>
        </section>

        {/* Recent patients */}
        <section className="rounded-lg border bg-card p-4">
          <h2 className="mb-3 font-semibold">Recent patients</h2>
          <ul className="space-y-2">
            {recentAgents.map((agent) => (
              <li key={agent.id}>
                <Link href={`/agents/${agent.id}`} className="text-sm font-medium hover:underline">
                  {agent.name}
                </Link>
                <p className="text-xs text-muted-foreground">{agent.model}</p>
              </li>
            ))}
          </ul>
          <Link href="/agents" className="mt-3 block text-xs text-primary hover:underline">
            View all patients →
          </Link>
        </section>

        {/* Quick actions */}
        <section className="rounded-lg border bg-card p-4">
          <h2 className="mb-3 font-semibold">Quick actions</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/agents" className="text-sm text-primary hover:underline">
                Patients on file →
              </Link>
            </li>
            <li>
              <Link href="/appointments" className="text-sm text-primary hover:underline">
                Upcoming sessions →
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-2xl font-bold">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
