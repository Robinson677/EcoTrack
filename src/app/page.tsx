"use client";

import { useState } from "react";
import { calculateCarbonFootprint } from "@/lib/calculator/carbonCalculator";
import type { CalculationOutcome } from "@/types/carbon";
import { Header } from "@/components/Header";
import { CarbonInput } from "@/components/CarbonInput";
import { CalculateButton } from "@/components/CalculateButton";
import { CarbonResult } from "@/components/CarbonResult";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [input, setInput] = useState("");
  const [outcome, setOutcome] = useState<CalculationOutcome | null>(null);

  const handleCalculate = () => {
    const result = calculateCarbonFootprint(input);
    setOutcome(result);
  };

  const handleReset = () => {
    setInput("");
    setOutcome(null);
  };

  const showResult = outcome?.success === true;
  const showError = outcome?.success === false;

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Header />

        <section className="mt-10 space-y-5 rounded-2xl border border-gray-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          {!showResult && (
            <>
              <CarbonInput value={input} onChange={setInput} />
              {showError && <ErrorMessage message={outcome.error.message} />}
              <div className="flex justify-center sm:justify-start">
                <CalculateButton onClick={handleCalculate} />
              </div>
            </>
          )}

          {showResult && (
            <CarbonResult result={outcome.result} onReset={handleReset} />
          )}
        </section>

        <Footer />
      </div>
    </main>
  );
}
