import { calculateTax } from "../../src/server/home.actions";

describe("calculateTax", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
    global.fetch = originalFetch;
  });

  it("calls fetch with the correct endpoint and returns parsed JSON", async () => {
    const mockResponse = {
      tax_brackets: [
        {
          min: 0,
          max: 50197,
          rate: 0.15,
        },
        {
          min: 50197,
          max: 100392,
          rate: 0.205,
        },
        {
          min: 100392,
          max: 155625,
          rate: 0.26,
        },
        {
          min: 155625,
          max: 221708,
          rate: 0.29,
        },
        {
          min: 221708,
          rate: 0.33,
        },
      ],
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    const result = await calculateTax(2024);

    // ensure fetch was called
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining("/tax-calculator/tax-year/2024"),
    );
    expect(result).toEqual(mockResponse);
  });
});
