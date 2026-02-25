"use server";

const API_URL = process.env.NEXT_API_URL;

export async function calculateTax(taxYear: number) {
  return fetch(API_URL + "/tax-calculator/tax-year/" + taxYear).then((res) =>
    res.json(),
  );
}
