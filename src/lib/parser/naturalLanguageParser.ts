import {
  ACTIVITY_KEYWORDS,
  ELECTRICITY_KWH_PATTERN,
  TRANSPORT_MODES,
  TRANSPORT_WITH_DISTANCE_PATTERN,
  WALKING_DISTANCE_PATTERN,
} from "@/lib/constants/activityKeywords";
import { EMISSION_FACTORS } from "@/lib/constants/emissionFactors";
import type { ActivityType, DetectedActivity } from "@/types/carbon";

function parseNumber(value: string): number {
  const normalized = value.replace(",", ".");
  const parsed = parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeTransportMode(mode: string): ActivityType | null {
  const key = mode.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const withAccent = mode.toLowerCase();
  return TRANSPORT_MODES[withAccent] ?? TRANSPORT_MODES[key] ?? null;
}

function createActivity(
  type: ActivityType,
  options: Partial<DetectedActivity> = {}
): DetectedActivity {
  return {
    type,
    label: EMISSION_FACTORS[type].label,
    ...options,
  };
}

function extractTransportWithDistance(text: string): DetectedActivity[] {
  const activities: DetectedActivity[] = [];
  const pattern = new RegExp(TRANSPORT_WITH_DISTANCE_PATTERN.source, "gi");
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    const distanceKm = parseNumber(match[1]);
    const transportType = normalizeTransportMode(match[2]);

    if (transportType && distanceKm > 0) {
      activities.push(
        createActivity(transportType, {
          distanceKm,
          quantity: distanceKm,
          unit: "km",
        })
      );
    }
  }

  return activities;
}

function extractWalkingDistance(text: string): DetectedActivity[] {
  const activities: DetectedActivity[] = [];
  const pattern = new RegExp(WALKING_DISTANCE_PATTERN.source, "gi");
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    const distanceKm = parseNumber(match[1]);
    if (distanceKm > 0) {
      activities.push(
        createActivity("walking", {
          distanceKm,
          quantity: distanceKm,
          unit: "km",
        })
      );
    }
  }

  return activities;
}

function extractElectricity(text: string): DetectedActivity[] {
  const hasElectricityKeyword = ACTIVITY_KEYWORDS.find(
    (k) => k.type === "electricity"
  )?.patterns.some((p) => p.test(text));

  if (!hasElectricityKeyword) {
    return [];
  }

  const pattern = new RegExp(ELECTRICITY_KWH_PATTERN.source, "gi");
  const match = pattern.exec(text);
  const kwh = match ? parseNumber(match[1]) : 1;

  return [
    createActivity("electricity", {
      quantity: kwh,
      unit: "kWh",
    }),
  ];
}

function extractMeat(text: string): DetectedActivity[] {
  const meatKeyword = ACTIVITY_KEYWORDS.find((k) => k.type === "meat");
  const hasMeat = meatKeyword?.patterns.some((p) => p.test(text));

  if (!hasMeat) {
    return [];
  }

  return [
    createActivity("meat", {
      quantity: 1,
      unit: "porción",
    }),
  ];
}

function extractStandaloneTransportKeywords(
  text: string,
  existingTypes: Set<ActivityType>
): DetectedActivity[] {
  const activities: DetectedActivity[] = [];

  for (const keyword of ACTIVITY_KEYWORDS) {
    if (keyword.type === "meat" || keyword.type === "electricity") {
      continue;
    }

    if (existingTypes.has(keyword.type)) {
      continue;
    }

    const found = keyword.patterns.some((p) => p.test(text));
    if (found) {
      activities.push(createActivity(keyword.type));
    }
  }

  return activities;
}

function deduplicateActivities(
  activities: DetectedActivity[]
): DetectedActivity[] {
  const seen = new Set<string>();
  const result: DetectedActivity[] = [];

  for (const activity of activities) {
    const key = `${activity.type}-${activity.distanceKm ?? ""}-${activity.quantity ?? ""}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(activity);
    }
  }

  return result;
}

/**
 * Analiza texto en español y extrae actividades con cantidades relevantes.
 */
export function parseNaturalLanguage(text: string): DetectedActivity[] {
  const normalized = text.trim();
  if (!normalized) {
    return [];
  }

  const transportActivities = extractTransportWithDistance(normalized);
  const walkingActivities = extractWalkingDistance(normalized);
  const meatActivities = extractMeat(normalized);
  const electricityActivities = extractElectricity(normalized);

  const distanceBasedTypes = new Set<ActivityType>(
    [...transportActivities, ...walkingActivities].map((a) => a.type)
  );

  const standaloneTransport = extractStandaloneTransportKeywords(
    normalized,
    distanceBasedTypes
  );

  return deduplicateActivities([
    ...transportActivities,
    ...walkingActivities,
    ...meatActivities,
    ...electricityActivities,
    ...standaloneTransport,
  ]);
}
