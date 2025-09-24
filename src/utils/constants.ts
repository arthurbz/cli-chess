import { File, Rank } from "@/types";

const Files: File[] = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;
const Ranks: Rank[] = [1, 2, 3, 4, 5, 6, 7, 8] as const;

/** Maps file letter to their corresponding indices in an 8x8 matrix. */
const fileToIndex: Record<File, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  E: 4,
  F: 5,
  G: 6,
  H: 7,
} as const;

/** Maps rank numbers to their corresponding indices in an 8x8 matrix. */
const rankToIndex: Record<Rank, number> = {
  1: 0,
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 7,
} as const;

export { Files, Ranks, fileToIndex, rankToIndex };
