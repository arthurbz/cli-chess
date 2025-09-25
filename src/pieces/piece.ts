import { Color } from "@/enums";

abstract class Piece {
  public color: Color;
  public abstract get symbol(): string;
}

export default Piece;
