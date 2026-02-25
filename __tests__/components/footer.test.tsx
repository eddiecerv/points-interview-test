import { render, screen } from "@testing-library/react";
import Footer from "@/src/components/Footer/footer.component";

describe("Footer", () => {
  it("should display author information", () => {
    render(<Footer />);
    expect(
      screen.getByText(/Made by Eduardo Vallecillo Cervantes/i),
    ).toBeInTheDocument();
  });
});
