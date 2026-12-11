import { describe, it, expect } from "vitest";
import { calculateFundraising } from "./fundraising";

describe("calculateFundraising", () => {
  // Arrange
  const testCases = [
    {
      name: "debe calcular correctamente una recaudación parcial",
      raised: 110000,
      goal: 350000,
      expectedRemaining: 240000,
      expectedRealPercentage: 31.43,
      expectedProgress: 31.43,
    },
    {
      name: "debe calcular correctamente un objetivo alcanzado",
      raised: 350000,
      goal: 350000,
      expectedRemaining: 0,
      expectedRealPercentage: 100,
      expectedProgress: 100,
    },
    {
      name: "debe calcular correctamente un objetivo superado",
      raised: 420000,
      goal: 350000,
      expectedRemaining: 0,
      expectedRealPercentage: 120,
      expectedProgress: 100,
    },
    {
      name: "debe calcular correctamente una recaudación cero",
      raised: 0,
      goal: 350000,
      expectedRemaining: 350000,
      expectedRealPercentage: 0,
      expectedProgress: 0,
    },
    {
      name: "debe gestionar correctamente una recaudación negativa",
      raised: -5000,
      goal: 350000,
      expectedRemaining: 350000,
      expectedRealPercentage: 0,
      expectedProgress: 0,
    },
    {
      name: "debe gestionar correctamente un objetivo cero",
      raised: 110000,
      goal: 0,
      expectedRemaining: 0,
      expectedRealPercentage: 0,
      expectedProgress: 0,
    },
    {
      name: "debe gestionar correctamente un objetivo negativo",
      raised: 110000,
      goal: -350000,
      expectedRemaining: 0,
      expectedRealPercentage: 0,
      expectedProgress: 0,
    },
    {
      name: "debe gestionar una recaudación NaN",
      raised: NaN,
      goal: 350000,
      expectedRemaining: 350000,
      expectedRealPercentage: 0,
      expectedProgress: 0,
    },
    {
      name: "debe gestionar un objetivo infinito",
      raised: 110000,
      goal: Infinity,
      expectedRemaining: 0,
      expectedRealPercentage: 0,
      expectedProgress: 0,
    },
  ];

  it.each(testCases)(
    "$name",
    ({
      raised,
      goal,
      expectedRemaining,
      expectedRealPercentage,
      expectedProgress,
    }) => {
      // Act
      const result = calculateFundraising(raised, goal);

      // Assert
      expect(result.remaining).toBe(expectedRemaining);
      expect(result.realPercentage).toBeCloseTo(expectedRealPercentage);
      expect(result.progress).toBeCloseTo(expectedProgress);
    },
  );
});
