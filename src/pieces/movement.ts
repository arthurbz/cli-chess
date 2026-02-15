import { Board } from "@/board";
import { BoardSquare } from "@/enums";

type IsValidMoveParams = {
  to: BoardSquare;
  board: Board;
};

type GetPossibleMovesParams = {
  from: BoardSquare;
  board: Board;
};

interface Movement {
  isValidMove(params: IsValidMoveParams): boolean;
  getValidMoves(params: GetPossibleMovesParams): Array<BoardSquare>;
}

export { Movement, IsValidMoveParams, GetPossibleMovesParams };
