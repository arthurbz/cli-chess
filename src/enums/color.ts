export const PieceColor = {
  WHITE: 1,
  BLACK: 2,
} as const;

export type PieceColor = (typeof PieceColor)[keyof typeof PieceColor];
