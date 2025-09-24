import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class Knight implements Piece {
  public color: Color;
  public position: Position;

  constructor(color: Color, position: Position) {
    this.color = color;
    this.position = position;
  }
}

export default Knight;
