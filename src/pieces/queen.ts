import { Piece } from "@/pieces";
import { PieceColor } from "@/enums/color";

class Queen implements Piece {
  public color: PieceColor;
  public position: [string, number];
}

export default Queen;
