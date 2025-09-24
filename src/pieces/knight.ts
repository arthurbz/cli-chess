import { Piece } from "@/pieces";
import { Color } from "@/enums";

class Knight implements Piece {
  public color: Color;

  constructor(color: Color) {
  this.color = color;
  }
}

export default Knight;
