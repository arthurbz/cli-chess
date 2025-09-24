import { Board } from "@/board";
import { Pawn, Knight, Bishop, Rook, Queen, King } from "@/pieces";
import { Color, BoardSquare } from "@/enums";

class InitialBoardBuilder {
  private board: Board;

  public create(): InitialBoardBuilder {
    this.board = new Board();
    return this;
  }

  public addPawns(): InitialBoardBuilder {
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.A2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.B2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.C2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.D2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.E2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.F2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.G2);
    this.board.addPiece(new Pawn(Color.WHITE), BoardSquare.H2);

    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.A7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.B7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.C7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.D7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.E7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.F7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.G7);
    this.board.addPiece(new Pawn(Color.BLACK), BoardSquare.H7);
    return this;
  }

  public addRooks(): InitialBoardBuilder {
    this.board.addPiece(new Rook(Color.WHITE), BoardSquare.A1);
    this.board.addPiece(new Rook(Color.WHITE), BoardSquare.H1);
    this.board.addPiece(new Rook(Color.BLACK), BoardSquare.A8);
    this.board.addPiece(new Rook(Color.BLACK), BoardSquare.H8);
    return this;
  }

  public addKnights(): InitialBoardBuilder {
    this.board.addPiece(new Knight(Color.WHITE), BoardSquare.B1);
    this.board.addPiece(new Knight(Color.WHITE), BoardSquare.G1);
    this.board.addPiece(new Knight(Color.BLACK), BoardSquare.B8);
    this.board.addPiece(new Knight(Color.BLACK), BoardSquare.G8);
    return this;
  }

  public addBishops(): InitialBoardBuilder {
    this.board.addPiece(new Bishop(Color.WHITE), BoardSquare.C1);
    this.board.addPiece(new Bishop(Color.WHITE), BoardSquare.F1);
    this.board.addPiece(new Bishop(Color.BLACK), BoardSquare.C8);
    this.board.addPiece(new Bishop(Color.BLACK), BoardSquare.F8);
    return this;
  }

  public addQueens(): InitialBoardBuilder {
    this.board.addPiece(new Queen(Color.WHITE), BoardSquare.D1);
    this.board.addPiece(new Queen(Color.BLACK), BoardSquare.D8);
    return this;
  }

  public addKings(): InitialBoardBuilder {
    this.board.addPiece(new King(Color.WHITE), BoardSquare.E1);
    this.board.addPiece(new King(Color.BLACK), BoardSquare.E8);
    return this;
  }

  public build(): Board {
    return this.board;
  }
}

export default InitialBoardBuilder;
