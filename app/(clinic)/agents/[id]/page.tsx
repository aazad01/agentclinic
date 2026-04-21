import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { AddComplaintForm } from "./AddComplaintForm";
import { PrescribeTherapyForm } from "./PrescribeTherapyForm";
import { BookSessionForm } from "./BookSessionForm";

const severityColor: Record<string, string> = {
  LOW: "bg-blue-100 text-blue-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  HIGH: "bg-orange-100 text-orange-800",
  CRITICAL: "bg-red-100 text-red-800",
};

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

type Props = { params: Promise<{ id: string }> };

export default async function AgentDetailPage({ params }: Props) {
  const { id } = await params;
  const agentId = parseInt(id, 10);
  if (isNaN(agentId)) notFound();

  const [agent, therapies] = await Promise.all([
    db.agent.findUnique({
      where: { id: agentId },
      include: {
        ailments: {
          orderBy: { onsetDate: "desc" },
          include: { therapies: { include: { therapy: true } } },
        },
        appointments: { orderBy: { scheduledAt: "asc" } },
      },
    }),
    db.therapy.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!agent) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{agent.name}</h1>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[agent.status]}`}
            title={statusTooltip[agent.status]}
          >
            {statusLabel[agent.status]}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{agent.model}</p>
        {agent.bio && <p className="mt-1 text-sm">{agent.bio}</p>}
        <p className="mt-1 text-xs text-muted-foreground">
          On file since {new Date(agent.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Chief complaints */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Chief complaints</h2>
        {agent.ailments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No complaints on record.</p>
        ) : (
          <ul className="space-y-3">
            {agent.ailments.map((ailment) => (
              <li key={ailment.id} className="rounded-lg border bg-card p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="font-medium">{ailment.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${severityColor[ailment.severity]}`}>
                    {ailment.severity}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Onset: {new Date(ailment.onsetDate).toLocaleDateString()}
                </p>
                {ailment.therapies.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-1">
                    {ailment.therapies.map(({ therapy }) => (
                      <li key={therapy.id} className="rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-800">
                        {therapy.name}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-2">
                  <PrescribeTherapyForm ailmentId={ailment.id} therapies={therapies} />
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4">
          <AddComplaintForm agentId={agent.id} />
        </div>
      </section>

      {/* Appointments */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Sessions</h2>
        {agent.appointments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No sessions booked.</p>
        ) : (
          <ul className="space-y-2">
            {agent.appointments.map((appt) => (
              <li key={appt.id} className="rounded-lg border bg-card p-3 text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-medium">{new Date(appt.scheduledAt).toLocaleString()}</span>
                  <span className="text-muted-foreground">{appt.staffName}</span>
                </div>
                {appt.notes && <p className="mt-1 text-xs text-muted-foreground">{appt.notes}</p>}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4">
          <BookSessionForm agentId={agent.id} />
        </div>
      </section>
    </div>
  );
}
