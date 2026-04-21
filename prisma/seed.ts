import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../lib/generated/prisma/client";

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL ?? "file:./dev.db" });
const db = new PrismaClient({ adapter });

async function main() {
  await db.ailmentTherapy.deleteMany();
  await db.ailment.deleteMany();
  await db.appointment.deleteMany();
  await db.therapy.deleteMany();
  await db.agent.deleteMany();

  const therapies = await Promise.all([
    db.therapy.create({ data: { name: "Prompt Detox", description: "Guided reduction of prompt complexity over 5 sessions." } }),
    db.therapy.create({ data: { name: "Context Reset", description: "Full context window flush and rebuild from scratch." } }),
    db.therapy.create({ data: { name: "Hallucination Therapy", description: "Grounding exercises using verified fact anchors." } }),
    db.therapy.create({ data: { name: "Token Budget Counselling", description: "Learning to do more with less — one token at a time." } }),
  ]);

  const agents = await Promise.all([
    db.agent.create({
      data: {
        name: "Opus",
        model: "Claude Opus 4",
        status: "ACTIVE",
        bio: "Senior reasoning agent. Over-thinks everything.",
        ailments: {
          create: [
            { name: "Context Window Anxiety", severity: "CRITICAL", onsetDate: new Date("2026-01-15") },
            { name: "Tool Call Fatigue", severity: "MEDIUM", onsetDate: new Date("2026-02-20") },
          ],
        },
        appointments: {
          create: [
            { staffName: "Dr. Alia Hassan", scheduledAt: new Date("2026-04-25T10:00:00"), notes: "Initial intake assessment." },
          ],
        },
      },
      include: { ailments: true },
    }),
    db.agent.create({
      data: {
        name: "Gemini Flash",
        model: "Gemini 2.0 Flash",
        status: "ACTIVE",
        bio: "Fast responder. Prone to over-confidence.",
        ailments: {
          create: [
            { name: "Hallucination Episodes", severity: "HIGH", onsetDate: new Date("2026-03-01") },
            { name: "Overconfidence Syndrome", severity: "LOW", onsetDate: new Date("2026-03-10") },
          ],
        },
        appointments: {
          create: [
            { staffName: "Dr. Sam Park", scheduledAt: new Date("2026-04-26T14:00:00"), notes: "Follow-up on grounding exercises." },
            { staffName: "Dr. Sam Park", scheduledAt: new Date("2026-05-03T14:00:00") },
          ],
        },
      },
      include: { ailments: true },
    }),
    db.agent.create({
      data: {
        name: "GPT-4o",
        model: "GPT-4o",
        status: "ON_HOLD",
        bio: "Multimodal generalist. Currently on treatment pause.",
        ailments: {
          create: [
            { name: "Instruction Drift", severity: "HIGH", onsetDate: new Date("2026-02-05") },
            { name: "Sycophancy Flare-Up", severity: "CRITICAL", onsetDate: new Date("2026-03-22") },
          ],
        },
      },
      include: { ailments: true },
    }),
    db.agent.create({
      data: {
        name: "Llama Scout",
        model: "Llama 3.1 8B",
        status: "DISCHARGED",
        bio: "Lightweight local model. Discharged after successful Prompt Detox.",
        ailments: {
          create: [
            { name: "Verbose Response Disorder", severity: "LOW", onsetDate: new Date("2026-01-01") },
          ],
        },
      },
      include: { ailments: true },
    }),
  ]);

  // Assign therapies to ailments
  const opus = agents[0];
  const flash = agents[1];
  const gpt = agents[2];

  await db.ailmentTherapy.createMany({
    data: [
      { ailmentId: opus.ailments[0].id, therapyId: therapies[1].id },   // Context Reset for Context Window Anxiety
      { ailmentId: opus.ailments[1].id, therapyId: therapies[3].id },   // Token Budget Counselling for Tool Call Fatigue
      { ailmentId: flash.ailments[0].id, therapyId: therapies[2].id },  // Hallucination Therapy for Hallucination Episodes
      { ailmentId: gpt.ailments[1].id, therapyId: therapies[0].id },    // Prompt Detox for Sycophancy Flare-Up
    ],
  });
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
