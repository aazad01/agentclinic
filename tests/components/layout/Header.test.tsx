import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "@/components/layout/Header";

describe("Header", () => {
  it("renders the AgentClinic wordmark", () => {
    render(<Header />);
    expect(screen.getByText("AgentClinic")).toBeInTheDocument();
  });

  it("renders a <header> element", () => {
    const { container } = render(<Header />);
    expect(container.querySelector("header")).toBeInTheDocument();
  });
});
