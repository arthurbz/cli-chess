import { File, Rank } from "@/types";
import { Color } from "@/enums/color";

type BoardSquareInfo = {
  file: File;
  rank: Rank;
  fileIndex: number;
  rankIndex: number;
  color: Color;
};

export type BoardSquare = (typeof BoardSquare)[keyof typeof BoardSquare];

export const BoardSquare: Record<`${File}${Rank}`, BoardSquareInfo> = {
  A1: { file: "A", rank: 1, fileIndex: 0, rankIndex: 0, color: Color.BLACK },
  A2: { file: "A", rank: 2, fileIndex: 0, rankIndex: 1, color: Color.WHITE },
  A3: { file: "A", rank: 3, fileIndex: 0, rankIndex: 2, color: Color.BLACK },
  A4: { file: "A", rank: 4, fileIndex: 0, rankIndex: 3, color: Color.WHITE },
  A5: { file: "A", rank: 5, fileIndex: 0, rankIndex: 4, color: Color.BLACK },
  A6: { file: "A", rank: 6, fileIndex: 0, rankIndex: 5, color: Color.WHITE },
  A7: { file: "A", rank: 7, fileIndex: 0, rankIndex: 6, color: Color.BLACK },
  A8: { file: "A", rank: 8, fileIndex: 0, rankIndex: 7, color: Color.WHITE },
  B1: { file: "B", rank: 1, fileIndex: 1, rankIndex: 0, color: Color.WHITE },
  B2: { file: "B", rank: 2, fileIndex: 1, rankIndex: 1, color: Color.BLACK },
  B3: { file: "B", rank: 3, fileIndex: 1, rankIndex: 2, color: Color.WHITE },
  B4: { file: "B", rank: 4, fileIndex: 1, rankIndex: 3, color: Color.BLACK },
  B5: { file: "B", rank: 5, fileIndex: 1, rankIndex: 4, color: Color.WHITE },
  B6: { file: "B", rank: 6, fileIndex: 1, rankIndex: 5, color: Color.BLACK },
  B7: { file: "B", rank: 7, fileIndex: 1, rankIndex: 6, color: Color.WHITE },
  B8: { file: "B", rank: 8, fileIndex: 1, rankIndex: 7, color: Color.BLACK },
  C1: { file: "C", rank: 1, fileIndex: 2, rankIndex: 0, color: Color.BLACK },
  C2: { file: "C", rank: 2, fileIndex: 2, rankIndex: 1, color: Color.WHITE },
  C3: { file: "C", rank: 3, fileIndex: 2, rankIndex: 2, color: Color.BLACK },
  C4: { file: "C", rank: 4, fileIndex: 2, rankIndex: 3, color: Color.WHITE },
  C5: { file: "C", rank: 5, fileIndex: 2, rankIndex: 4, color: Color.BLACK },
  C6: { file: "C", rank: 6, fileIndex: 2, rankIndex: 5, color: Color.WHITE },
  C7: { file: "C", rank: 7, fileIndex: 2, rankIndex: 6, color: Color.BLACK },
  C8: { file: "C", rank: 8, fileIndex: 2, rankIndex: 7, color: Color.WHITE },
  D1: { file: "D", rank: 1, fileIndex: 3, rankIndex: 0, color: Color.WHITE },
  D2: { file: "D", rank: 2, fileIndex: 3, rankIndex: 1, color: Color.BLACK },
  D3: { file: "D", rank: 3, fileIndex: 3, rankIndex: 2, color: Color.WHITE },
  D4: { file: "D", rank: 4, fileIndex: 3, rankIndex: 3, color: Color.BLACK },
  D5: { file: "D", rank: 5, fileIndex: 3, rankIndex: 4, color: Color.WHITE },
  D6: { file: "D", rank: 6, fileIndex: 3, rankIndex: 5, color: Color.BLACK },
  D7: { file: "D", rank: 7, fileIndex: 3, rankIndex: 6, color: Color.WHITE },
  D8: { file: "D", rank: 8, fileIndex: 3, rankIndex: 7, color: Color.BLACK },
  E1: { file: "E", rank: 1, fileIndex: 4, rankIndex: 0, color: Color.BLACK },
  E2: { file: "E", rank: 2, fileIndex: 4, rankIndex: 1, color: Color.WHITE },
  E3: { file: "E", rank: 3, fileIndex: 4, rankIndex: 2, color: Color.BLACK },
  E4: { file: "E", rank: 4, fileIndex: 4, rankIndex: 3, color: Color.WHITE },
  E5: { file: "E", rank: 5, fileIndex: 4, rankIndex: 4, color: Color.BLACK },
  E6: { file: "E", rank: 6, fileIndex: 4, rankIndex: 5, color: Color.WHITE },
  E7: { file: "E", rank: 7, fileIndex: 4, rankIndex: 6, color: Color.BLACK },
  E8: { file: "E", rank: 8, fileIndex: 4, rankIndex: 7, color: Color.WHITE },
  F1: { file: "F", rank: 1, fileIndex: 5, rankIndex: 0, color: Color.WHITE },
  F2: { file: "F", rank: 2, fileIndex: 5, rankIndex: 1, color: Color.BLACK },
  F3: { file: "F", rank: 3, fileIndex: 5, rankIndex: 2, color: Color.WHITE },
  F4: { file: "F", rank: 4, fileIndex: 5, rankIndex: 3, color: Color.BLACK },
  F5: { file: "F", rank: 5, fileIndex: 5, rankIndex: 4, color: Color.WHITE },
  F6: { file: "F", rank: 6, fileIndex: 5, rankIndex: 5, color: Color.BLACK },
  F7: { file: "F", rank: 7, fileIndex: 5, rankIndex: 6, color: Color.WHITE },
  F8: { file: "F", rank: 8, fileIndex: 5, rankIndex: 7, color: Color.BLACK },
  G1: { file: "G", rank: 1, fileIndex: 6, rankIndex: 0, color: Color.BLACK },
  G2: { file: "G", rank: 2, fileIndex: 6, rankIndex: 1, color: Color.WHITE },
  G3: { file: "G", rank: 3, fileIndex: 6, rankIndex: 2, color: Color.BLACK },
  G4: { file: "G", rank: 4, fileIndex: 6, rankIndex: 3, color: Color.WHITE },
  G5: { file: "G", rank: 5, fileIndex: 6, rankIndex: 4, color: Color.BLACK },
  G6: { file: "G", rank: 6, fileIndex: 6, rankIndex: 5, color: Color.WHITE },
  G7: { file: "G", rank: 7, fileIndex: 6, rankIndex: 6, color: Color.BLACK },
  G8: { file: "G", rank: 8, fileIndex: 6, rankIndex: 7, color: Color.WHITE },
  H1: { file: "H", rank: 1, fileIndex: 7, rankIndex: 0, color: Color.WHITE },
  H2: { file: "H", rank: 2, fileIndex: 7, rankIndex: 1, color: Color.BLACK },
  H3: { file: "H", rank: 3, fileIndex: 7, rankIndex: 2, color: Color.WHITE },
  H4: { file: "H", rank: 4, fileIndex: 7, rankIndex: 3, color: Color.BLACK },
  H5: { file: "H", rank: 5, fileIndex: 7, rankIndex: 4, color: Color.WHITE },
  H6: { file: "H", rank: 6, fileIndex: 7, rankIndex: 5, color: Color.BLACK },
  H7: { file: "H", rank: 7, fileIndex: 7, rankIndex: 6, color: Color.WHITE },
  H8: { file: "H", rank: 8, fileIndex: 7, rankIndex: 7, color: Color.BLACK },
} as const;
