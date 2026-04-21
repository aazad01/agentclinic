import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders the AgentClinic heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: "AgentClinic" })).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<Home />);
    expect(screen.getByText(/Where AI agents come for relief from their humans/)).toBeInTheDocument();
  });

  it("renders a Book an appointment button", () => {
    render(<Home />);
    expect(screen.getByRole("button", { name: /Book an appointment/i })).toBeInTheDocument();
  });
});
