"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/db";

async function requireAuth(): Promise<FormState | null> {
  const session = await auth();
  if (!session) return { error: "You must be signed in to do that." };
  return null;
}

const addComplaintSchema = z.object({
  name: z.string().min(1, "Name is required"),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  onsetDate: z.coerce.date(),
});

const prescribeTherapySchema = z.object({
  ailmentId: z.coerce.number().int(),
  therapyId: z.coerce.number().int(),
});

const bookSessionSchema = z.object({
  staffName: z.string().min(1, "Staff name is required"),
  scheduledAt: z.coerce.date(),
  notes: z.string().optional(),
});

export type FormState = { error?: string; success?: boolean };

export async function addComplaint(agentId: number, _prev: FormState, formData: FormData): Promise<FormState> {
  const authError = await requireAuth();
  if (authError) return authError;
  const parsed = addComplaintSchema.safeParse({
    name: formData.get("name"),
    severity: formData.get("severity"),
    onsetDate: formData.get("onsetDate"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await db.ailment.create({
    data: { ...parsed.data, agentId },
  });

  revalidatePath(`/agents/${agentId}`);
  return { success: true };
}

export async function prescribeTherapy(_prev: FormState, formData: FormData): Promise<FormState> {
  const authError = await requireAuth();
  if (authError) return authError;
  const parsed = prescribeTherapySchema.safeParse({
    ailmentId: formData.get("ailmentId"),
    therapyId: formData.get("therapyId"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { ailmentId, therapyId } = parsed.data;

  const existing = await db.ailmentTherapy.findUnique({
    where: { ailmentId_therapyId: { ailmentId, therapyId } },
  });
  if (existing) return { error: "This therapy is already prescribed." };

  const ailment = await db.ailment.findUnique({ where: { id: ailmentId } });
  if (!ailment) return { error: "Ailment not found." };

  await db.ailmentTherapy.create({ data: { ailmentId, therapyId } });
  revalidatePath(`/agents/${ailment.agentId}`);
  return { success: true };
}

export async function bookSession(agentId: number, _prev: FormState, formData: FormData): Promise<FormState> {
  const authError = await requireAuth();
  if (authError) return authError;
  const parsed = bookSessionSchema.safeParse({
    staffName: formData.get("staffName"),
    scheduledAt: formData.get("scheduledAt"),
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await db.appointment.create({
    data: { ...parsed.data, agentId },
  });

  revalidatePath(`/agents/${agentId}`);
  return { success: true };
}
