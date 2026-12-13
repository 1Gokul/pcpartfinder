import { useEffect, useState } from "react";
import { loadProfanityChecker, type ProfanityChecker } from "../utils/profanity";

/**
 * Returns the profanity checker once its chunk has loaded, or `null` while it
 * is still loading.
 */
export function useProfanityChecker(): ProfanityChecker | null {
  const [checker, setChecker] = useState<ProfanityChecker | null>(null);

  useEffect(() => {
    let active = true;

    void loadProfanityChecker()
      .then((loadedChecker) => {
        if (active) {
          // Wrap in a callback so React stores the function instead of calling it.
          setChecker(() => loadedChecker);
        }
      })
      .catch(() => {
        // Keep the checker null so publishing stays disabled if the chunk fails.
      });

    return () => {
      active = false;
    };
  }, []);

  return checker;
}
