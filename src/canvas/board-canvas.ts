import { Board } from "@/board";
import { Color } from "@/enums";

class BoardCanvas {
  private board: Board;

  constructor(board: Board) {
    this.board = board;
  }

  render(): void {
    this.board.boardMatrix.forEach((rank, i) => {
      const squareArray = [];
      const rankArray = [];

      rank.forEach((file) => {
        squareArray.push(
          file.piece
            ? file.piece.symbol
            : file.square.color === Color.WHITE
              ? "⬜"
              : "⬛"
        );

        rankArray.push(`${file.square.file}${file.square.rank}`);
      });

      console.log(squareArray.join(" | "));
    });
  }
}

export default BoardCanvas;
