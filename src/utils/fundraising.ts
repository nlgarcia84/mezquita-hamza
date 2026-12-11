interface FundraisingResult {
  realPercentage: number;
  remaining: number;
  progress: number;
}

export const calculateFundraising = (
  raised: number,
  goal: number,
): FundraisingResult => {
  // Comprobación para ver si la cantidad recaudada no es negativa
  const validRaised = raised < 0 ? 0 : raised;

  // Valores devueltos en el objeto

  // Porcentaje real %
  const realPercentage = goal > 0 ? (validRaised / goal) * 100 : 0;
  // Falta por recaudar
  const remaining = validRaised < goal ? goal - validRaised : 0;
  // Progreso %
  const progress = realPercentage > 100 ? 100 : realPercentage;

  return {
    realPercentage,
    remaining,
    progress,
  };
};
