"use client";

import { Suspense } from "react";
import TaxTable from "./tax-table.component";
import TaxForm from "./tax-form.component";
import useTaxStore from "@/src/store/useTax.store";

export default function Home() {
  const { errors, taxBrackets, isLoading } = useTaxStore((state) => state);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold">Tax Calculator</h1>

        <div className="flex flex-col gap-4 w-[400px]">
          <TaxForm />
        </div>

        <div className="flex">
          {errors && errors.length > 0 ? (
            <div className="text-red-500">
              There was an error on communicating to the server. Please try
              again, later.
            </div>
          ) : isLoading ? (
            <div className="text-center text-2xl">Loading...</div>
          ) : taxBrackets && taxBrackets.length > 0 ? (
            <TaxTable />
          ) : null}
        </div>
      </main>
    </div>
  );
}
