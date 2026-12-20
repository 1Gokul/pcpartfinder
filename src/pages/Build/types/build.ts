import type { BuildAtomType } from "../../../types/build";

export type CreateBuildPayload = {
  name: string;
  build: BuildAtomType;
};

export type PublishedBuild = CreateBuildPayload & {
  id: string;
  createdAt?: string | null;
};
