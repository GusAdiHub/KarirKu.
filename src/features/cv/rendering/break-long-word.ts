const segmenter = new Intl.Segmenter("id", { granularity: "grapheme" });

export function createWordBreaker(maxGraphemes: number) {
  return function breakWord(word: string) {
    const graphemes = Array.from(
      segmenter.segment(word),
      ({ segment }) => segment,
    );
    if (graphemes.length <= maxGraphemes) return [word];
    return Array.from(
      { length: Math.ceil(graphemes.length / maxGraphemes) },
      (_, index) => ({
        string: graphemes
          .slice(index * maxGraphemes, (index + 1) * maxGraphemes)
          .join(""),
        hyphen: null,
      }),
    );
  };
}

export const breakLongWord = createWordBreaker(24);
