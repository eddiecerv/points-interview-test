import { calculateTax } from "@/src/server/home.actions";
import { TaxFormInputs } from "@/src/shared/types/taxes.type";
import useTaxStore from "@/src/store/useTax.store";
import { useForm } from "react-hook-form";

export default function TaxForm() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<TaxFormInputs>();

  const { setTaxBrackets, setSalary, setErrors, setLoading } = useTaxStore(
    (state) => state,
  );

  const onSubmit = async (data: TaxFormInputs) => {
    setSalary(data.income);
    setLoading(true);

    await calculateTax(data.taxYear)
      .then((response) => {
        setTaxBrackets(response.tax_brackets);
        setErrors([]);
      })
      .catch(({ errors }) => {
        setErrors(errors);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <label className="mb-2" htmlFor="income">
            Annual Income
          </label>
          <input
            data-testid="income-input"
            className="border-b-2 border-md"
            {...register("income", { required: true })}
            placeholder="Annual Income"
          />
          {errors.income && (
            <span className="text-red-500">This field is required</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="mb-2" htmlFor="taxYear">
            Tax Year
          </label>
          <select
            data-testid="taxYear-input"
            className="border-b-2 border-md"
            {...register("taxYear", { required: true })}
            defaultValue={2022}
          >
            <option value="">Select a tax year</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
            <option value="2020">2020</option>
            <option value="2019">2019</option>
          </select>
          {errors.taxYear && (
            <span className="text-red-500">This field is required</span>
          )}
        </div>
        <div>
          <button
            data-testid="submit-button"
            type="submit"
            className="border border-md border-black bg-white hover:bg-gray-100 text-black py-2 px-4 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
}
