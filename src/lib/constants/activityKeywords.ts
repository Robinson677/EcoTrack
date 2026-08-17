import type { ActivityType } from "@/types/carbon";

export interface ActivityKeyword {
  type: ActivityType;
  patterns: RegExp[];
  label: string;
}

export const ACTIVITY_KEYWORDS: ActivityKeyword[] = [
  {
    type: "meat",
    label: "Consumo de carne",
    patterns: [/\bcarne\b/i],
  },
  {
    type: "bus",
    label: "Viaje en bus",
    patterns: [/\b(?:bus|autob[uú]s)\b/i],
  },
  {
    type: "car",
    label: "Viaje en carro",
    patterns: [/\b(?:carro|auto|coche|autom[oó]vil)\b/i],
  },
  {
    type: "bicycle",
    label: "Viaje en bicicleta",
    patterns: [/\b(?:bicicleta|bici)\b/i],
  },
  {
    type: "walking",
    label: "Caminata",
    patterns: [/\b(?:camin[eé]|caminar|and[eé]|caminata)\b/i],
  },
  {
    type: "electricity",
    label: "Consumo de electricidad",
    patterns: [/\b(?:electricidad|luz|energ[ií]a\s+el[eé]ctrica)\b/i],
  },
];

export const TRANSPORT_MODES: Record<string, ActivityType> = {
  bus: "bus",
  autobus: "bus",
  "autobús": "bus",
  carro: "car",
  auto: "car",
  coche: "car",
  automovil: "car",
  "automóvil": "car",
  bicicleta: "bicycle",
  bici: "bicycle",
  camine: "walking",
  "caminé": "walking",
  caminar: "walking",
  caminata: "walking",
  ande: "walking",
  "andé": "walking",
};

export const DISTANCE_PATTERN =
  /(\d+(?:[.,]\d+)?)\s*(?:km|kil[oó]metros?|kilometros?)/gi;

export const TRANSPORT_WITH_DISTANCE_PATTERN =
  /(\d+(?:[.,]\d+)?)\s*(?:km|kil[oó]metros?|kilometros?)\s*(?:en|por|de)\s*(bus|autob[uú]s|autobus|carro|auto|coche|autom[oó]vil|bicicleta|bici)/gi;

export const WALKING_DISTANCE_PATTERN =
  /(?:camin[eé]|and[eé]|caminar)\s+(\d+(?:[.,]\d+)?)\s*(?:km|kil[oó]metros?|kilometros?)/gi;

export const ELECTRICITY_KWH_PATTERN =
  /(\d+(?:[.,]\d+)?)\s*(?:kwh|kilovatios?-?horas?)/gi;
