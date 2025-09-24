import { File } from "@/types";
import { Position } from "@/enums";
import { Piece } from "@/pieces";
import { rankToIndex } from "@/utils/constants";

class Board {
  private pieces: Piece[];
  private squares: Record<File, Array<Piece | null>>;

  constructor() {
    this.squares = {
      H: Array(8).fill(null),
      G: Array(8).fill(null),
      F: Array(8).fill(null),
      E: Array(8).fill(null),
      D: Array(8).fill(null),
      C: Array(8).fill(null),
      B: Array(8).fill(null),
      A: Array(8).fill(null),
    };
  }

  getPieces(): Piece[] {
    return this.pieces;
  }

  addPiece(piece: Piece, [file, rank]: Position): void {
    this.squares[file][rankToIndex[rank]] = piece;
  }

  removePiece([file, rank]: Position): void {
    this.squares[file][rankToIndex[rank]] = null;
  }
}

export default Board;
