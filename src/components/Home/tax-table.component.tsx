import {
  formatNumber,
  getRoundedTax,
  getTaxPayable,
} from "@/src/shared/functions/numbers.function";
import useTaxStore from "@/src/store/useTax.store";

export default function TaxTable() {
  const { taxBrackets, salary } = useTaxStore((state) => state);

  return (
    <table
      data-testid="tax-table"
      className="w-full border-collapse border border-gray-300"
    >
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-2">Salary</th>
          <th className="border border-gray-300 px-4 py-2">Tax Rate</th>
          <th className="border border-gray-300 px-4 py-2">Tax Payable</th>
        </tr>
      </thead>
      <tbody>
        {taxBrackets && taxBrackets.length > 0 ? (
          taxBrackets.map((bracket, index) => (
            <tr
              key={`tax-bracket-${index}-${salary}`}
              id={`min-${bracket.min}-${salary}-${bracket.max}`}
              className={
                salary >= bracket.min && salary <= bracket.max
                  ? "bg-green-100"
                  : ""
              }
            >
              <td className="border border-gray-300 px-4 py-2">
                {formatNumber(bracket.min)}
                {" - "}
                {index < taxBrackets.length - 1
                  ? formatNumber(bracket.max)
                  : "Above"}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {getRoundedTax(bracket.rate * 100)}%
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {formatNumber(
                  getRoundedTax(getTaxPayable(bracket.min, bracket.rate)),
                )}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              className="border border-gray-300 px-4 py-2 text-center"
              colSpan={3}
            >
              No tax brackets available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
