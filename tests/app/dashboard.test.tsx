import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("@/lib/db", () => ({
  db: {
    appointment: { findMany: vi.fn().mockResolvedValue([]) },
    agent: { findMany: vi.fn().mockResolvedValue([]), count: vi.fn().mockResolvedValue(0) },
    ailment: { count: vi.fn().mockResolvedValue(0) },
    ailmentTherapy: { count: vi.fn().mockResolvedValue(0) },
  },
}));

describe("Dashboard page (/dashboard)", () => {
  it("exports a default async function", async () => {
    const mod = await import("@/app/(clinic)/dashboard/page");
    expect(typeof mod.default).toBe("function");
  });

  it("renders welcome heading", async () => {
    const { default: DashboardPage } = await import("@/app/(clinic)/dashboard/page");
    const jsx = await DashboardPage();
    render(jsx as React.ReactElement);
    expect(screen.getByRole("heading", { name: /welcome back/i })).toBeInTheDocument();
  });

  it("renders quick stats section", async () => {
    const { default: DashboardPage } = await import("@/app/(clinic)/dashboard/page");
    const jsx = await DashboardPage();
    render(jsx as React.ReactElement);
    expect(screen.getAllByText(/patients on file/i).length).toBeGreaterThan(0);
  });
});
