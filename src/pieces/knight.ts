import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class Knight implements Piece {
  public color: Color;
  public position: Position;
}

export default Knight;
