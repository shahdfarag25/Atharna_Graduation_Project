import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface StartGameBody {
  player1: string;
  player2: string;
  player1Symbol: "X" | "O";
}

interface PlayMoveBody {
  gameId: number;
  index: number;
  symbol: "X" | "O";
}

export const startGame = async (
  req: Request<{}, {}, StartGameBody>,
  res: Response
) => {
  const userId = req.user?.id;
  const { player1, player2, player1Symbol } = req.body;

  const player2Symbol = player1Symbol === "X" ? "O" : "X";
  const initialBoard = JSON.stringify(Array(9).fill(""));
  const initialTurn = player1Symbol;

  try {
    const newGame = await prisma.game.create({
      data: {
        player1,
        player2,
        player1Symbol,
        player2Symbol,
        board: initialBoard,
        currentTurnSymbol: initialTurn,
        createdById: userId,
      },
    });

    res.status(201).json({ message: "Game started", game: newGame });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const playMove = async (
  req: Request<{}, {}, PlayMoveBody>,
  res: Response
) => {

  const userId = req.user?.id;
  const { gameId, index, symbol } = req.body;

  try {
    const game = await prisma.game.findUnique({ where: { id: gameId } });
    if (!game){
        res.status(404).json({ message: "Game not found" });
        return;

    }  
    // Check turn
    if (game.currentTurnSymbol !== symbol) {
        res.status(400).json({ message: `It's not ${symbol}'s turn` });
      return; 
    }

    let board = JSON.parse(game.board) as string[];
    if (board[index]){
        res.status(400).json({ message: "Cell already taken" });
        return;
    }
       

    board[index] = symbol;

    // Check winner
    const winner = checkWinner(board);

    // Check if draw
    const isDraw = !winner && board.every((cell) => cell !== "");

    // Next turn symbol or null if game ended
    const nextTurnSymbol = winner || isDraw ? null : symbol === "X" ? "O" : "X";

    // Update game
    const updatedGame = await prisma.game.update({
      where: { id: gameId },
      data: {
        board: JSON.stringify(board),
        winner: winner || null,
        currentTurnSymbol: nextTurnSymbol,
      },
    });

    //  points if winner
    if (winner) {
      await prisma.user.update({
        where: { id: userId },
        data: { points: { increment: 15 } },
      });

      res.status(200).json({
        message: `Game ended. Player with symbol '${winner}' wins!`,
        game: updatedGame,
      });
      return ;
    }

    if (isDraw) {
        res.status(200).json({
          message: "Game ended in a draw!",
          game: updatedGame,
        });
      return  ;
    }

    // Continue game
    res.status(200).json({ message: "Move played", game: updatedGame });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong ededddd" });
  }
};


const checkWinner = (board: string[]): string | null => {
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // cols
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  for (const [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
};
