import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class Rook implements Piece {
  public color: Color;
  public position: Position;
}

export default Rook;
