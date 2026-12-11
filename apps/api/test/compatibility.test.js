import { describe, expect, it } from "vitest";
import { calculateCompatibility } from "../src/utils/compatibility.js";

describe("Roommate compatibility scoring", () => {
  it("scores high when preferences align closely", () => {
    const a = {
      preferred_city: "Bengaluru",
      budget_min: 250,
      budget_max: 400,
      sleep_schedule: "early_bird",
      cleanliness_level: 5,
      smoking: false,
      pets: false,
      work_from_home: true,
      guests_policy: "rarely"
    };
    const b = { ...a };

    const result = calculateCompatibility(a, b);
    expect(result.score).toBe(100);
    expect(result.highlights.length).toBeGreaterThan(0);
  });

  it("scores lower when city, sleep, smoking, and cleanliness differ", () => {
    const a = {
      preferred_city: "Bengaluru",
      budget_min: 200,
      budget_max: 300,
      sleep_schedule: "early_bird",
      cleanliness_level: 5,
      smoking: false,
      pets: false,
      work_from_home: true,
      guests_policy: "rarely"
    };
    const b = {
      preferred_city: "Pune",
      budget_min: 500,
      budget_max: 700,
      sleep_schedule: "night_owl",
      cleanliness_level: 1,
      smoking: true,
      pets: true,
      work_from_home: false,
      guests_policy: "often"
    };

    const result = calculateCompatibility(a, b);
    expect(result.score).toBeLessThan(30);
  });
});
