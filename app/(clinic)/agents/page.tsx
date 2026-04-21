import Link from "next/link";
import { db } from "@/lib/db";

const statusLabel: Record<string, string> = {
  ACTIVE: "Active",
  DISCHARGED: "Discharged",
  ON_HOLD: "On Hold",
};

const statusTooltip: Record<string, string> = {
  ACTIVE: "Currently receiving treatment",
  DISCHARGED: "Treatment complete; released from care",
  ON_HOLD: "Treatment paused pending review",
};

const statusColor: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-800",
  DISCHARGED: "bg-slate-100 text-slate-700",
  ON_HOLD: "bg-yellow-100 text-yellow-800",
};

export default async function AgentsPage() {
  const agents = await db.agent.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { ailments: true } } },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Patients on file</h1>
      {agents.length === 0 ? (
        <p className="text-muted-foreground">No patients on file yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <li key={agent.id}>
              <Link
                href={`/agents/${agent.id}`}
                className="block rounded-lg border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <span className="font-semibold">{agent.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[agent.status]}`}
                    title={statusTooltip[agent.status]}
                  >
                    {statusLabel[agent.status]}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{agent.model}</p>
                {agent.bio && (
                  <p className="mt-1 text-xs text-muted-foreground">{agent.bio}</p>
                )}
                <p className="mt-2 text-xs text-muted-foreground">
                  {agent._count.ailments} complaint{agent._count.ailments !== 1 ? "s" : ""}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
