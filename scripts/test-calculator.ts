import { calculateCarbonFootprint } from "../src/lib/calculator/carbonCalculator";
import { parseNaturalLanguage } from "../src/lib/parser/naturalLanguageParser";

interface TestCase {
  name: string;
  input: string;
  expectedTotal?: number;
  expectedError?: string;
  maxActivities?: number;
  activityTypes?: string[];
  noDuplicates?: boolean;
}

const testCases: TestCase[] = [
  {
    name: "CASO 1 - carne + bus 20km",
    input: "Hoy comí carne y viajé 20 km en bus",
    expectedTotal: 4.5,
    activityTypes: ["meat", "bus"],
  },
  {
    name: "CASO 2 - bus + carro",
    input: "Viajé 10 km en bus y 5 km en carro",
    expectedTotal: 2.05,
    activityTypes: ["bus", "car"],
  },
  {
    name: "CASO 3 - caminar",
    input: "Hoy caminé 3 km",
    expectedTotal: 0,
    activityTypes: ["walking"],
  },
  {
    name: "CASO 4 - bicicleta",
    input: "Fui 15 km en bicicleta",
    expectedTotal: 0,
    activityTypes: ["bicycle"],
    noDuplicates: true,
  },
  {
    name: "CASO 5 - solo carne",
    input: "Hoy comí carne",
    expectedTotal: 2.5,
    activityTypes: ["meat"],
  },
  {
    name: "CASO 6 - input vacío",
    input: "",
    expectedError: "EMPTY_INPUT",
  },
  {
    name: "CASO 7 - sin actividades",
    input: "Hoy fui al parque",
    expectedError: "NO_ACTIVITIES",
  },
  {
    name: "kilómetros con acento",
    input: "Hoy viajé 20 kilómetros en bus",
    expectedTotal: 2.0,
    activityTypes: ["bus"],
  },
  {
    name: "carro 10 km",
    input: "Hoy viajé 10 km en carro",
    expectedTotal: 2.1,
    activityTypes: ["car"],
  },
  {
    name: "caminar 5 km",
    input: "Hoy caminé 5 km",
    expectedTotal: 0,
    activityTypes: ["walking"],
  },
  {
    name: "bici 8 km",
    input: "Hoy fui 8 km en bici",
    expectedTotal: 0,
    activityTypes: ["bicycle"],
    noDuplicates: true,
  },
  {
    name: "electricidad 5 kWh",
    input: "Hoy consumí 5 kWh de electricidad",
    expectedTotal: 2.0,
    activityTypes: ["electricity"],
  },
  {
    name: "decimal con coma",
    input: "Viajé 10,5 km en bus",
    expectedTotal: 1.05,
    activityTypes: ["bus"],
  },
  {
    name: "kilometros sin acento",
    input: "Recorrí 12 kilometros en carro",
    expectedTotal: 2.52,
    activityTypes: ["car"],
  },
];

let passed = 0;
let failed = 0;

for (const test of testCases) {
  const outcome = calculateCarbonFootprint(test.input);
  const activities = parseNaturalLanguage(test.input);
  const errors: string[] = [];

  if (test.expectedError) {
    if (outcome.success) {
      errors.push(`expected error ${test.expectedError}, got success`);
    } else if (outcome.error.code !== test.expectedError) {
      errors.push(
        `expected error code ${test.expectedError}, got ${outcome.error.code}`
      );
    }
  } else if (!outcome.success) {
    errors.push(`unexpected error: ${outcome.error.message}`);
  } else if (
    test.expectedTotal !== undefined &&
    outcome.result.totalKg !== test.expectedTotal
  ) {
    errors.push(
      `expected total ${test.expectedTotal}, got ${outcome.result.totalKg}`
    );
  }

  if (test.activityTypes) {
    const types = outcome.success
      ? outcome.result.activities.map((a) => a.type)
      : activities.map((a) => a.type);
    for (const type of test.activityTypes) {
      if (!types.includes(type as (typeof types)[number])) {
        errors.push(`missing activity type: ${type}`);
      }
    }
  }

  if (test.noDuplicates && activities.length > 0) {
    const typeCounts = new Map<string, number>();
    for (const a of activities) {
      typeCounts.set(a.type, (typeCounts.get(a.type) ?? 0) + 1);
    }
    for (const [type, count] of typeCounts) {
      if (count > 1) {
        errors.push(`duplicate activity type: ${type} (${count}x)`);
      }
    }
  }

  if (errors.length === 0) {
    console.log(`PASS: ${test.name}`);
    passed++;
  } else {
    console.log(`FAIL: ${test.name}`);
    for (const e of errors) console.log(`  - ${e}`);
    if (outcome.success) {
      console.log(
        "  activities:",
        outcome.result.activities.map((a) => ({
          type: a.type,
          km: a.distanceKm,
          emission: a.emissionKg,
        }))
      );
    }
    failed++;
  }
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
