// Ignore formatting marks only. Keep other punctuation and all letters/digits.
const formatting = /[\s'"\p{Pi}\p{Pf}\u02BC\u05BE\u05F3\u05F4\u2010-\u2015\u2032\u2033\uFE58\uFE63\uFF02\uFF07\uFF0D-]/gu;
const hebrewPoints = /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;

export const matchesAnswer = (answer: string, expected: string, ignoreHebrewPoints = false): boolean => {
  const normalize = (value: string) => {
    const lower = value.toLowerCase();
    return (ignoreHebrewPoints ? lower.replace(hebrewPoints, "") : lower).replace(formatting, "");
  };
  const normalizedAnswer = normalize(answer);
  return normalizedAnswer.length > 0 && normalizedAnswer === normalize(expected);
};
