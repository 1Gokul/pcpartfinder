export type ProfanityChecker = (text: string) => boolean;

let checkerPromise: Promise<ProfanityChecker> | null = null;

/**
 * Loads the profanity matcher on first call
 */
export const loadProfanityChecker = (): Promise<ProfanityChecker> => {
  checkerPromise ??= import("obscenity")
    .then(({ RegExpMatcher, englishDataset, englishRecommendedTransformers }) => {
      const matcher = new RegExpMatcher({
        ...englishDataset.build(),
        ...englishRecommendedTransformers,
      });

      return (text: string) => matcher.hasMatch(text);
    })
    .catch((error: unknown) => {
      checkerPromise = null;
      throw error;
    });

  return checkerPromise;
};
