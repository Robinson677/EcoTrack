import type { CarbonCalculationResult } from "@/types/carbon";
import { formatCo2 } from "@/lib/utils/format";
import { ActivityList } from "./ActivityList";

interface CarbonResultProps {
  result: CarbonCalculationResult;
  onReset: () => void;
}

export function CarbonResult({ result, onReset }: CarbonResultProps) {
  return (
    <section
      aria-live="polite"
      className="animate-fade-in space-y-6 rounded-2xl border border-eco-200 bg-white p-6 shadow-sm"
    >
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          CO₂ estimado
        </p>
        <p className="mt-2 text-4xl font-bold text-eco-700 sm:text-5xl">
          {formatCo2(result.totalKg)}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          Este resultado es una estimación educativa basada en factores
          aproximados. No representa un cálculo científico certificado.
        </p>
      </div>

      <ActivityList activities={result.activities} />

      {result.warnings.length > 0 && (
        <div className="rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
          <p className="text-sm font-medium text-amber-900">Avisos</p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-amber-800">
            {result.warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-eco-300 bg-eco-50 px-6 py-3 text-sm font-semibold text-eco-800 transition hover:bg-eco-100 focus:outline-none focus:ring-2 focus:ring-eco-300 focus:ring-offset-2"
        >
          Realizar otro cálculo
        </button>
      </div>
    </section>
  );
}
