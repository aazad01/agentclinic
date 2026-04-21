import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import MainLayout from "@/components/layout/MainLayout";

describe("MainLayout", () => {
  it("renders children inside <main>", () => {
    render(<MainLayout><p>hello</p></MainLayout>);
    expect(screen.getByRole("main")).toContainElement(screen.getByText("hello"));
  });

  it("renders the header", () => {
    render(<MainLayout><span /></MainLayout>);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("renders the footer", () => {
    render(<MainLayout><span /></MainLayout>);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
