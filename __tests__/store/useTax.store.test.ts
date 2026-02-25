import { afterEach, beforeEach, describe, expect, it } from "@jest/globals";

describe("useTaxStore", () => {
  let useTaxStore: any;

  beforeEach(() => {
    jest.resetModules();
    useTaxStore = require("@/src/store/useTax.store").default;
  });

  afterEach(() => {
    // reset to defaults
    useTaxStore.setState({
      salary: 0,
      taxBrackets: [],
      errors: [],
      isLoading: false,
    });
  });

  it("should update salary via setSalary", () => {
    const { setSalary } = useTaxStore.getState();
    setSalary(12345);
    expect(useTaxStore.getState().salary).toBe(12345);
  });

  it("should update taxBrackets via setTaxBrackets", () => {
    const { setTaxBrackets } = useTaxStore.getState();
    const brackets = [{ min: 0, max: 10, rate: 0.1 }];
    setTaxBrackets(brackets);
    expect(useTaxStore.getState().taxBrackets).toEqual(brackets);
  });

  it("should update errors and loading", () => {
    const { setErrors, setLoading } = useTaxStore.getState();
    setErrors([{ message: "err" }]);
    setLoading(true);
    expect(useTaxStore.getState().errors).toEqual([{ message: "err" }]);
    expect(useTaxStore.getState().isLoading).toBe(true);
  });
});
