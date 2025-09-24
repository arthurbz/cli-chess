import { File, Rank } from "@/types";
import { BoardSquare } from "@/enums";
import { Piece } from "@/pieces";

const FILES: File[] = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;
const RANKS: Rank[] = [1, 2, 3, 4, 5, 6, 7, 8] as const;

type BoardSquareState = {
  square: BoardSquare;
  piece: Piece | null;
}

class Board {
  private boardMatrix: BoardSquareState[][];

  constructor() {
    for (const file of FILES) {
      for (const rank of RANKS) {
        const square = BoardSquare[`${file}${rank}`];

        this.boardMatrix[square.fileIndex][square.rankIndex] = {
          square,
          piece: null,
        };
      }
    }
  }

  addPiece(piece: Piece, square: BoardSquare): void {
    this.boardMatrix[square.fileIndex][square.rankIndex] = { square, piece };
  }

  removePiece(square: BoardSquare): void {
    this.boardMatrix[square.fileIndex][square.rankIndex] = {
      square,
      piece: null,
    };
  }
}

export default Board;
