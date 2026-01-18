// Very rough cost estimator. For real billing, use provider usage fields.
export const estimateCost = (provider: string, inputChars: number, outputChars: number): number => {
  // Defaults chosen conservatively; adjust per model.
  const inTokens = Math.ceil(inputChars / 4);
  const outTokens = Math.ceil(outputChars / 4);

  const pricingPer1k: Record<string, { in: number; out: number }> = {
    OpenAI: { in: 0.00015, out: 0.0006 },
    Anthropic: { in: 0.003, out: 0.015 },
    Gemini: { in: 0.001, out: 0.002 },
    Provider4: { in: 0.001, out: 0.001 },
  };

  const p = pricingPer1k[provider] || { in: 0.001, out: 0.001 };
  return (inTokens / 1000) * p.in + (outTokens / 1000) * p.out;
};
