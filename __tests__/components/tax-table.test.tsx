import React from "react";
import { render, screen } from "@testing-library/react";

const mockTaxBrackets = [
  { min: 0, max: 50000, rate: 0.15 },
  { min: 50001, max: 100000, rate: 0.2 },
];

jest.mock("@/src/store/useTax.store", () => {
  return jest.fn((selector) =>
    selector({
      taxBrackets: mockTaxBrackets,
      salary: 30000,
    }),
  );
});

import TaxTable from "@/src/components/Home/tax-table.component";

describe("TaxTable Component", () => {
  it("should renders rows and highlights the matching bracket", async () => {
    render(<TaxTable />);

    const table = screen.getByTestId("tax-table");
    expect(table).toBeInTheDocument();

    // There should be two data rows
    const rows = table.querySelectorAll("tbody tr");
    expect(rows.length).toBe(2);

    // The first row corresponds to salary 30000 (within 0-50000) and should have highlight
    const firstRow = rows[0];
    expect(firstRow.className).toMatch(/bg-green-100/);

    // Check that formatted numbers and percentages appear
    expect(firstRow.textContent).toContain("$0");
    expect(firstRow.textContent).toContain("50,000");
    expect(firstRow.textContent).toContain("15%");
  });
});
