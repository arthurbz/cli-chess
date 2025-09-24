import { Piece } from "@/pieces";
import { Color } from "@/enums";

class King implements Piece {
  public color: Color;

  constructor(color: Color) {
  this.color = color;
  }
}

export default King;
