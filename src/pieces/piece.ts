import { PieceColor } from "@/enums/color";

abstract class Piece {
  public color: PieceColor;
  public position: [string, number];
}

export default Piece;
