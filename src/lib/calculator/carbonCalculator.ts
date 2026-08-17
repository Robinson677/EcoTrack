import { EMISSION_FACTORS, DISTANCE_BASED_TYPES } from "@/lib/constants/emissionFactors";
import { parseNaturalLanguage } from "@/lib/parser/naturalLanguageParser";
import type {
  ActivityEmission,
  CalculationError,
  CalculationOutcome,
  CarbonCalculationResult,
  DetectedActivity,
} from "@/types/carbon";

const ERROR_MESSAGES = {
  EMPTY_INPUT:
    "Por favor, describe tus actividades del día antes de calcular tu huella.",
  NO_ACTIVITIES:
    "No pudimos identificar actividades conocidas en tu descripción. Intenta mencionar acciones como comer carne, viajar en bus o caminar.",
  PARSE_ERROR:
    "No pudimos procesar tu descripción. Intenta reformularla con actividades simples.",
} as const;

function calculateActivityEmission(
  activity: DetectedActivity
): ActivityEmission {
  const factorInfo = EMISSION_FACTORS[activity.type];
  let emissionKg = 0;
  let note: string | undefined;

  if (activity.type === "meat") {
    const portions = activity.quantity ?? 1;
    emissionKg = factorInfo.factor * portions;
  } else if (activity.type === "electricity") {
    const kwh = activity.quantity ?? 1;
    emissionKg = factorInfo.factor * kwh;
  } else if (DISTANCE_BASED_TYPES.includes(activity.type)) {
    if (activity.distanceKm && activity.distanceKm > 0) {
      emissionKg = factorInfo.factor * activity.distanceKm;
    } else {
      note =
        "No se detectó una distancia en kilómetros para esta actividad. La emisión se estimó en 0 kg CO₂.";
    }
  }

  return {
    ...activity,
    emissionKg: Math.round(emissionKg * 100) / 100,
    factorUsed: factorInfo.factor,
    factorUnit: factorInfo.unit,
    note,
  };
}

function buildWarnings(activities: ActivityEmission[]): string[] {
  const warnings: string[] = [];

  for (const activity of activities) {
    if (activity.note) {
      warnings.push(activity.note);
    }
  }

  return warnings;
}

function calculateFromActivities(
  activities: DetectedActivity[]
): CarbonCalculationResult {
  const activityEmissions = activities.map(calculateActivityEmission);
  const totalKg =
    Math.round(
      activityEmissions.reduce((sum, item) => sum + item.emissionKg, 0) * 100
    ) / 100;

  return {
    activities: activityEmissions,
    totalKg,
    warnings: buildWarnings(activityEmissions),
  };
}

function createError(code: keyof typeof ERROR_MESSAGES): CalculationError {
  return {
    code,
    message: ERROR_MESSAGES[code],
  };
}

/**
 * Punto de entrada principal: valida input, parsea y calcula la huella de carbono.
 */
export function calculateCarbonFootprint(input: string): CalculationOutcome {
  const trimmed = input.trim();

  if (!trimmed) {
    return { success: false, error: createError("EMPTY_INPUT") };
  }

  try {
    const activities = parseNaturalLanguage(trimmed);

    if (activities.length === 0) {
      return { success: false, error: createError("NO_ACTIVITIES") };
    }

    const result = calculateFromActivities(activities);
    return { success: true, result };
  } catch {
    return { success: false, error: createError("PARSE_ERROR") };
  }
}

export { calculateFromActivities, calculateActivityEmission };
