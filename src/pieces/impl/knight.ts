import { Piece } from "@/pieces";
import { BoardSquare, Color } from "@/enums";
import { IsValidMoveParams, GetPossibleMovesParams } from "@/pieces/movement";

class Knight extends Piece {
  public color: Color;

  constructor(color: Color) {
    super();
    this.color = color;
  }

  get symbol(): string {
    return this.color === Color.WHITE ? "♘" : "♞";
  }

  isValidMove({ to, board }: IsValidMoveParams): boolean {
    throw new Error("Method not implemented.");
  }

  getValidMoves({ from, board }: GetPossibleMovesParams): Array<BoardSquare> {
    throw new Error("Method not implemented.");
  }
}

export default Knight;
