import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "@/components/layout/Footer";

describe("Footer", () => {
  it("renders a <footer> element", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector("footer")).toBeInTheDocument();
  });

  it("contains the AgentClinic name", () => {
    render(<Footer />);
    expect(screen.getByText(/AgentClinic/)).toBeInTheDocument();
  });

  it("contains the clinic tagline", () => {
    render(<Footer />);
    expect(screen.getByText(/All agents seen by appointment/)).toBeInTheDocument();
  });

  it("displays the current year", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
  });
});
