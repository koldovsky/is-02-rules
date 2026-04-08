import { render, screen } from "@testing-library/react";

import { MegaButton } from "./MegaButton";

describe("MegaButton", () => {
  it("renders the provided label", () => {
    render(<MegaButton label="Launch" />);

    expect(screen.getByRole("button", { name: "Launch" })).toBeTruthy();
  });
});
