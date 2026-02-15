import { Color } from "@/enums";

class Game {
  public turn: Color;
  public moveCount: number;

  constructor() {
    this.turn = Color.WHITE;
    this.moveCount = 1;
  }

  switchTurn(): void {
    if (this.turn === Color.WHITE) {
      this.turn = Color.BLACK;
      this.moveCount++;
    } else {
      this.turn = Color.WHITE;
    }
  }

  makeMove(): void {
    this.switchTurn();
  }
}
