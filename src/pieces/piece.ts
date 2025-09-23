import { PieceColor } from "@/enums/color";

export abstract class Piece {
  public color: PieceColor;
  public position: [string, number];
}
