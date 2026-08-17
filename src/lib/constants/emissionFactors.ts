import type { ActivityType } from "@/types/carbon";

export interface EmissionFactor {
  type: ActivityType;
  label: string;
  factor: number;
  unit: string;
  description: string;
}

/**
 * Factores de emisión educativos para el MVP.
 * Valores aproximados con fines demostrativos, no certificados científicamente.
 */
export const EMISSION_FACTORS: Record<ActivityType, EmissionFactor> = {
  meat: {
    type: "meat",
    label: "Consumo de carne",
    factor: 2.5,
    unit: "kg CO₂ / porción",
    description: "Estimación por porción de carne consumida",
  },
  bus: {
    type: "bus",
    label: "Viaje en bus",
    factor: 0.1,
    unit: "kg CO₂ / km",
    description: "Estimación por kilómetro recorrido en autobús",
  },
  car: {
    type: "car",
    label: "Viaje en carro",
    factor: 0.21,
    unit: "kg CO₂ / km",
    description: "Estimación por kilómetro recorrido en automóvil",
  },
  bicycle: {
    type: "bicycle",
    label: "Viaje en bicicleta",
    factor: 0,
    unit: "kg CO₂ / km",
    description: "Transporte activo sin emisiones directas",
  },
  walking: {
    type: "walking",
    label: "Caminata",
    factor: 0,
    unit: "kg CO₂ / km",
    description: "Transporte activo sin emisiones directas",
  },
  electricity: {
    type: "electricity",
    label: "Consumo de electricidad",
    factor: 0.4,
    unit: "kg CO₂ / kWh",
    description: "Estimación por kilovatio-hora consumido",
  },
};

export const TRANSPORT_TYPES: ActivityType[] = [
  "bus",
  "car",
  "bicycle",
  "walking",
];

export const DISTANCE_BASED_TYPES: ActivityType[] = [
  "bus",
  "car",
  "bicycle",
  "walking",
];
