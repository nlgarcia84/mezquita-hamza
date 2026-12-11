interface FundraisingResult {
  realPercentage: number;
  remaining: number;
  progress: number;
  validRaised: number;
  validGoal: number;
}

export const calculateFundraising = (
  raised: number,
  goal: number,
): FundraisingResult => {
  // Comprobación para ver si la cantidad recaudada no es negativa o no finito
  const validRaised = raised < 0 || !Number.isFinite(raised) ? 0 : raised;

  // Comprobación para saber si goal es válido
  const validGoal = goal < 0 || !Number.isFinite(goal) ? 0 : goal;

  // Valores devueltos en el objeto
  // Porcentaje real %
  const realPercentage = validGoal > 0 ? (validRaised / validGoal) * 100 : 0;
  // Falta por recaudar
  const remaining = validRaised < validGoal ? validGoal - validRaised : 0;
  // Progreso %
  const progress = realPercentage > 100 ? 100 : realPercentage;

  return {
    realPercentage,
    remaining,
    progress,
    validRaised,
    validGoal,
  };
};
