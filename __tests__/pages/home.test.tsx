import Page from "@/app/page";
import { render, screen } from "@testing-library/react";

describe("Home Page", () => {
  it("Renders the main heading correctly", () => {
    render(<Page />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Tax Calculator");
  });
});
