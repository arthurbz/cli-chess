import { Piece } from "@/pieces";
import { PieceColor } from "@/enums/color";

class Knight implements Piece {
  public color: PieceColor;
  public position: [string, number];
}

export default Knight;
