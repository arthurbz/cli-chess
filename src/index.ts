import "./utils/register-alias";

import { Board, InitialBoardBuilder } from "@/board";
import { BoardCanvas } from "@/canvas";

const board: Board = new InitialBoardBuilder()
  .create()
  .addPawns()
  .addRooks()
  .addKnights()
  .addBishops()
  .addQueens()
  .addKings()
  .build();

const boardCanvas = new BoardCanvas(board);

boardCanvas.render();
