import { Piece } from "@/pieces";
import { Color, Position } from "@/enums";

class Pawn implements Piece {
  public color: Color;
  public position: Position;
}

export default Pawn;
