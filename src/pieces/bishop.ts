import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class Bishop implements Piece {
  public color: Color;
  public position: Position;
}

export default Bishop;
