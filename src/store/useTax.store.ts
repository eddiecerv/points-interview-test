import { create } from "zustand";
import { Taxbracket } from "../shared/types/taxes.type";

type ErrorResponse = {
  message: string;
};

interface TaxState {
  salary: number;
  taxBrackets: Taxbracket[];
  errors: ErrorResponse[];
  isLoading: boolean;
  setLoading: (isLoading: boolean) => void;
  setSalary: (salary: number) => void;
  setTaxBrackets: (taxBrackets: Taxbracket[]) => void;
  setErrors: (errors: ErrorResponse[]) => void;
}

const useTaxStore = create<TaxState>((set) => ({
  salary: 0,
  taxBrackets: [],
  errors: [],
  isLoading: false,
  setLoading: (isLoading: boolean) => set({ isLoading }),
  setSalary: (salary: number) => set({ salary }),
  setTaxBrackets: (taxBrackets: Taxbracket[]) => set({ taxBrackets }),
  setErrors: (errors: ErrorResponse[]) => set({ errors }),
}));

export default useTaxStore;
