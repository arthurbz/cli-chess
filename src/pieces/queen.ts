import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class Queen implements Piece {
  public color: Color;
  public position: Position;
}

export default Queen;
