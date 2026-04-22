import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import LandingPage from "@/app/page";

describe("Landing page (/)", () => {
  it("renders the AgentClinic heading", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { name: /AgentClinic/i })).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<LandingPage />);
    expect(screen.getByText(/where AI agents come for relief from their humans/i)).toBeInTheDocument();
  });

  it("renders a CTA linking to /login", () => {
    render(<LandingPage />);
    const link = screen.getByRole("link", { name: /book an appointment/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/login");
  });
});
