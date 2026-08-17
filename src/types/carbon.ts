export type ActivityType =
  | "meat"
  | "bus"
  | "car"
  | "bicycle"
  | "walking"
  | "electricity";

export interface DetectedActivity {
  type: ActivityType;
  label: string;
  quantity?: number;
  unit?: string;
  distanceKm?: number;
}

export interface ActivityEmission extends DetectedActivity {
  emissionKg: number;
  factorUsed: number;
  factorUnit: string;
  note?: string;
}

export interface CarbonCalculationResult {
  activities: ActivityEmission[];
  totalKg: number;
  warnings: string[];
}

export type CalculationErrorCode =
  | "EMPTY_INPUT"
  | "NO_ACTIVITIES"
  | "PARSE_ERROR";

export interface CalculationError {
  code: CalculationErrorCode;
  message: string;
}

export type CalculationOutcome =
  | { success: true; result: CarbonCalculationResult }
  | { success: false; error: CalculationError };

export interface AppState {
  input: string;
  outcome: CalculationOutcome | null;
}
