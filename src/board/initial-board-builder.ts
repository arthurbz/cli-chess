import { Board } from "@/board";
import { Pawn, Knight, Bishop, Rook, Queen, King } from "@/pieces";
import { Color } from "@/enums";
import { Files } from "@/utils/constants";

class InitialBoardBuilder {
  private board: Board;

  public create(): InitialBoardBuilder {
    this.board = new Board();

    return this;
  }

  public addPawns(): InitialBoardBuilder {
    Files.forEach((file) => {
      this.board.addPiece(new Pawn(Color.WHITE), [file, 2]);
      this.board.addPiece(new Pawn(Color.BLACK), [file, 7]);
    });

    return this;
  }

  public addRooks(): InitialBoardBuilder {
    this.board.addPiece(new Rook(Color.WHITE), ["A", 1]);
    this.board.addPiece(new Rook(Color.WHITE), ["H", 1]);
    this.board.addPiece(new Rook(Color.BLACK), ["A", 8]);
    this.board.addPiece(new Rook(Color.BLACK), ["H", 8]);

    return this;
  }

  public addKnights(): InitialBoardBuilder {
    this.board.addPiece(new Knight(Color.WHITE), ["B", 1]);
    this.board.addPiece(new Knight(Color.WHITE), ["G", 1]);
    this.board.addPiece(new Knight(Color.BLACK), ["B", 8]);
    this.board.addPiece(new Knight(Color.BLACK), ["G", 8]);

    return this;
  }

  public addBishops(): InitialBoardBuilder {
    this.board.addPiece(new Bishop(Color.WHITE), ["C", 1]);
    this.board.addPiece(new Bishop(Color.WHITE), ["F", 1]);
    this.board.addPiece(new Bishop(Color.BLACK), ["C", 8]);
    this.board.addPiece(new Bishop(Color.BLACK), ["F", 8]);

    return this;
  }

  public addQueens(): InitialBoardBuilder {
    this.board.addPiece(new Queen(Color.WHITE), ["D", 1]);
    this.board.addPiece(new Queen(Color.BLACK), ["D", 8]);

    return this;
  }

  public addKings(): InitialBoardBuilder {
    this.board.addPiece(new King(Color.WHITE), ["E", 1]);
    this.board.addPiece(new King(Color.BLACK), ["E", 8]);

    return this;
  }
}

export default InitialBoardBuilder;
