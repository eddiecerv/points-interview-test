import {
  formatNumber,
  getTaxPayable,
  getRoundedTax,
} from "@/src/shared/functions/numbers.function";

describe("numbers.function utilities", () => {
  it("should format numbers as dollars", () => {
    expect(formatNumber(200198)).toBe("$200,198");
    expect(formatNumber(1000)).toBe("$1,000");
    expect(formatNumber(0)).toBe("$0");
  });

  it("should calculate tax payable", () => {
    expect(getTaxPayable(100, 0.15)).toBeCloseTo(15);
    expect(getTaxPayable(50000, 0.2)).toBeCloseTo(10000);
  });

  it("should round numbers to 2 decimals", () => {
    expect(getRoundedTax(12.345)).toBeCloseTo(12.35);
    expect(getRoundedTax(1.234)).toBeCloseTo(1.23);
    expect(getRoundedTax(0)).toBeCloseTo(0);
  });
});
