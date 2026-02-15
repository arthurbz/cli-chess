import { BoardSquare, Color } from "@/enums";
import { GetPossibleMovesParams, IsValidMoveParams, Movement } from "@/pieces/movement";

abstract class Piece implements Movement {
  public abstract color: Color;
  public abstract get symbol(): string;
  public abstract isValidMove(params: IsValidMoveParams): boolean;
  public abstract getValidMoves(params: GetPossibleMovesParams): Array<BoardSquare>;
}

export default Piece;
