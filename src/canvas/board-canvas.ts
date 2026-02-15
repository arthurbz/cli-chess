import { Board } from "@/board";
import { Color } from "@/enums";
import chalk from "chalk";

class BoardCanvas {
  private board: Board;

  constructor(board: Board) {
    this.board = board;
  }

  render(): void {
    this.board.boardMatrix.forEach((rank, i) => {
      const squareArray: Array<string> = [];

      rank.forEach((file) => {
        const content = file.piece
          ? file.piece.color === Color.WHITE
            ? chalk.bold.white(file.piece.symbol)
            : chalk.bold.blue(file.piece.symbol)
          : " ";

        const square =
          file.square.color === Color.WHITE
            ? chalk.bgWhiteBright(` ${content} `)
            : chalk.bgBlack(` ${content} `);

        squareArray.push(square);
      });
      console.log(squareArray.join(""));
    });
  }
}

export default BoardCanvas;
