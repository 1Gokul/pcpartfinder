import { atomWithStorage } from "jotai/utils";
import { Categories, categoryLimits } from "../constants/categories";
import { atom } from "jotai";
import { BuildAtomSchema, type BuildAtomType } from "../types/build";

import { safeParse } from "valibot";

export const buildAtom = atomWithStorage<BuildAtomType>(
  "build",
  {
    GPU: [],
    CPU: [],
    MOBO: [],
    RAM: [],
    STORAGE: [],
    PSU: [],
    COOLING: [],
    CASE: [],
  },
  {
    getItem(key, initialValue) {
      const storedValue = localStorage.getItem(key);

      if (storedValue === null) {
        return initialValue;
      }

      try {
        const result = safeParse(BuildAtomSchema, JSON.parse(storedValue));

        if (result.success) {
          return Categories.reduce<BuildAtomType>((acc, cat) => {
            acc[cat] = (result.output[cat] ?? []).slice(0, categoryLimits[cat]);
            return acc;
          }, {} as BuildAtomType);
        }
      } catch (error) {
        console.error("[buildStorage] Failed to parse saved build", error);
      }

      console.warn("[buildStorage] Resetting invalid saved build");
      localStorage.setItem(key, JSON.stringify(initialValue));

      return initialValue;
    },
    setItem(key: string, value: BuildAtomType) {
      localStorage.setItem(key, JSON.stringify(value));
    },

    removeItem(key: string) {
      localStorage.removeItem(key);
    },
  },
  {
    getOnInit: true,
  },
);

export const buildNameAtom = atomWithStorage<string>("buildName", "");

export const newBuildItemIdAtom = atom<string | null>(null);
