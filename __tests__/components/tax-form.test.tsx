import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import TaxForm from "@/src/components/Home/tax-form.component";
import { Taxbracket } from "@/src/shared/types/taxes.type";

const mockSetTaxBrackets = jest.fn();
const mockSetSalary = jest.fn();
const mockSetErrors = jest.fn();
const mockSetLoading = jest.fn();

jest.mock("@/src/store/useTax.store", () => {
  return jest.fn(() => ({
    setTaxBrackets: mockSetTaxBrackets,
    setSalary: mockSetSalary,
    setErrors: mockSetErrors,
    setLoading: mockSetLoading,
  }));
});

jest.mock("@/src/server/home.actions", () => ({
  calculateTax: jest.fn(),
}));

describe("TaxForm Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should submits the form and triggers calculateTax and store setters", async () => {
    const actions = jest.requireMock("@/src/server/home.actions") as {
      calculateTax: jest.Mock;
    };

    actions.calculateTax.mockResolvedValueOnce({
      tax_brackets: [{ min: 0, max: 50197, rate: 0.15 }],
    } as unknown as Taxbracket[]);

    render(<TaxForm />);

    const incomeInput = screen.getByTestId("income-input") as HTMLInputElement;
    const taxYearSelect = screen.getByTestId(
      "taxYear-input",
    ) as HTMLSelectElement;
    const submitButton = screen.getByTestId("submit-button");

    fireEvent.change(incomeInput, { target: { value: "50000" } });
    fireEvent.change(taxYearSelect, { target: { value: "2022" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(actions.calculateTax).toHaveBeenCalled();
      const calledWith = (actions.calculateTax as jest.Mock).mock.calls[0][0];
      expect(["2022", 2022]).toContain(calledWith);

      const salaryArg = mockSetSalary.mock.calls[0][0];
      expect(["50000", 50000]).toContain(salaryArg);

      expect(mockSetTaxBrackets).toHaveBeenCalledWith([
        { min: 0, max: 50197, rate: 0.15 },
      ]);
      expect(mockSetErrors).toHaveBeenCalledWith([]);
      expect(mockSetLoading).toHaveBeenNthCalledWith(1, true);
      expect(mockSetLoading).toHaveBeenLastCalledWith(false);
    });
  });
});
