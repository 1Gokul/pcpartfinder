import type { BuildAtomType } from "../../../types/build";

export type BuildSummary = {
  id: string;
  name: string;
  build: BuildAtomType;
  totalPrice: number;
  createdAt?: string | null;
};

export type BuildListResponse = {
  total: number;
  results: BuildSummary[];
};
