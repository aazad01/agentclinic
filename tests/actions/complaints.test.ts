import { describe, it, expect } from "vitest";
import { z } from "zod";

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

describe("addComplaint schema", () => {
  it("accepts valid input", () => {
    const result = addComplaintSchema.safeParse({
      name: "Context Window Anxiety",
      severity: "HIGH",
      onsetDate: "2026-01-15",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty name", () => {
    const result = addComplaintSchema.safeParse({ name: "", severity: "LOW", onsetDate: "2026-01-01" });
    expect(result.success).toBe(false);
  });

  it("rejects invalid severity", () => {
    const result = addComplaintSchema.safeParse({ name: "Foo", severity: "EXTREME", onsetDate: "2026-01-01" });
    expect(result.success).toBe(false);
  });

  it("coerces date string to Date", () => {
    const result = addComplaintSchema.safeParse({ name: "X", severity: "LOW", onsetDate: "2026-03-10" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.onsetDate).toBeInstanceOf(Date);
  });
});

describe("prescribeTherapy schema", () => {
  it("coerces string IDs to numbers", () => {
    const result = prescribeTherapySchema.safeParse({ ailmentId: "3", therapyId: "1" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.ailmentId).toBe(3);
      expect(result.data.therapyId).toBe(1);
    }
  });
});

describe("bookSession schema", () => {
  it("accepts valid input with optional notes", () => {
    const result = bookSessionSchema.safeParse({
      staffName: "Dr. Hassan",
      scheduledAt: "2026-04-25T10:00",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty staffName", () => {
    const result = bookSessionSchema.safeParse({ staffName: "", scheduledAt: "2026-04-25T10:00" });
    expect(result.success).toBe(false);
  });

  it("coerces datetime string to Date", () => {
    const result = bookSessionSchema.safeParse({ staffName: "Dr. X", scheduledAt: "2026-04-25T10:00" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.scheduledAt).toBeInstanceOf(Date);
  });
});
