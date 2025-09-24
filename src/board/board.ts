import { Position } from "@/enums";
import Piece from "@/pieces/piece";

class Board {
  private pieces: Piece[];

  getPieces(): Piece[] {
    return this.pieces;
  }

  addPiece(piece: Piece): void {
    this.pieces.push(piece);
  }

  removePiece(position: Position): void {
    this.pieces = this.pieces.filter((piece) => piece.position !== position);
  }
}

export default Board;
