export type ProfanityChecker = (text: string) => boolean;

let checkerPromise: Promise<ProfanityChecker> | null = null;

/**
 * Loads the profanity matcher on first call. `obscenity` and its word list live
 * in a separate chunk, so they are only downloaded when the build page needs
 * them instead of on every page load.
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
      // Don't cache a failed load; a later mount can try again.
      checkerPromise = null;
      throw error;
    });

  return checkerPromise;
};
