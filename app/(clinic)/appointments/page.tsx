import Link from "next/link";
import { db } from "@/lib/db";

function groupByDate(appointments: { scheduledAt: Date; id: number; staffName: string; notes: string | null; agent: { id: number; name: string } }[]) {
  const groups = new Map<string, typeof appointments>();
  for (const appt of appointments) {
    const key = new Date(appt.scheduledAt).toLocaleDateString(undefined, {
      weekday: "long", year: "numeric", month: "long", day: "numeric",
    });
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(appt);
  }
  return groups;
}

export default async function AppointmentsPage() {
  const appointments = await db.appointment.findMany({
    orderBy: { scheduledAt: "asc" },
    include: { agent: { select: { id: true, name: true } } },
  });

  const groups = groupByDate(appointments);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Upcoming sessions</h1>
      {appointments.length === 0 ? (
        <p className="text-muted-foreground">No sessions booked.</p>
      ) : (
        <div className="space-y-8">
          {[...groups.entries()].map(([date, appts]) => (
            <section key={date}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{date}</h2>
              <ul className="space-y-2">
                {appts.map((appt) => (
                  <li key={appt.id} className="rounded-lg border bg-card p-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <Link href={`/agents/${appt.agent.id}`} className="font-medium hover:underline">
                          {appt.agent.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {new Date(appt.scheduledAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                          {" · "}
                          {appt.staffName}
                        </p>
                      </div>
                    </div>
                    {appt.notes && <p className="mt-1 text-xs text-muted-foreground">{appt.notes}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
