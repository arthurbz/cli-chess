import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class King implements Piece {
  public color: Color;
  public position: Position;
}

export default King;
