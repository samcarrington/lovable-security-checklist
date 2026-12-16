import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoadingState from "./LoadingState";

describe("LoadingState", () => {
  it("renders loading message", () => {
    render(<LoadingState />);

    expect(screen.getByText("Loading checklist...")).toBeInTheDocument();
  });

  it("renders spinner", () => {
    const { container } = render(<LoadingState />);

    const spinner = container.querySelector(".animate-spin");
    expect(spinner).toBeInTheDocument();
  });

  it("centers content on screen", () => {
    const { container } = render(<LoadingState />);

    const wrapper = container.querySelector(
      ".flex.min-h-screen.items-center.justify-center",
    );
    expect(wrapper).toBeInTheDocument();
  });
});
