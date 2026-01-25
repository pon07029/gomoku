import { useState, useCallback, useEffect } from 'react';
import { Chess, Move, Color, Square, PieceSymbol } from 'chess.js';

type CapturedPieces = {
  w: PieceSymbol[];
  b: PieceSymbol[];
};

export function useChess() {
  const [game, setGame] = useState(new Chess());
  const [fen, setFen] = useState(game.fen());
  const [history, setHistory] = useState<string[]>([]);
  const [turn, setTurn] = useState<Color>('w');
  const [winner, setWinner] = useState<Color | 'draw' | null>(null);
  const [inCheck, setInCheck] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: string, to: string } | null>(null);
  const [capturedPieces, setCapturedPieces] = useState<CapturedPieces>({ w: [], b: [] });

  // Re-sync state with game instance
  const updateState = useCallback(() => {
    setFen(game.fen());
    setTurn(game.turn());
    setInCheck(game.inCheck());
    setHistory(game.history());

    if (game.isGameOver()) {
      if (game.isCheckmate()) {
        setWinner(game.turn() === 'w' ? 'b' : 'w'); // Logic: if White turn + checkmate -> Black wins
      } else {
        setWinner('draw');
      }
    } else {
      setWinner(null);
    }
  }, [game]);

  const makeMove = useCallback((from: string, to: string) => {
    try {
      const move = game.move({ from, to, promotion: 'q' }); // Auto-promote to Queen for MVP
      if (move) {
        setLastMove({ from, to });
        updateState();
        setCapturedPieces(calculateCapturedPieces(game));
        return true;
      }
    } catch (e) {
      return false; // Invalid move
    }
    return false;
  }, [game, updateState]);

  const resetGame = useCallback(() => {
    const newGame = new Chess();
    setGame(newGame);
    setFen(newGame.fen());
    setTurn('w');
    setWinner(null);
    setInCheck(false);
    setHistory([]);
    setLastMove(null);
    setCapturedPieces({ w: [], b: [] });
  }, []);

  const undoMove = useCallback(() => {
    const undone = game.undo();
    if (!undone) return; // No move to undo

    // Create a new game instance from the current FEN to trigger re-render
    const newGame = new Chess(game.fen());
    setGame(newGame);
    setFen(newGame.fen());
    setTurn(newGame.turn());
    setInCheck(newGame.inCheck());
    setHistory(newGame.history());

    // Update winner status
    if (newGame.isGameOver()) {
      if (newGame.isCheckmate()) {
        setWinner(newGame.turn() === 'w' ? 'b' : 'w');
      } else {
        setWinner('draw');
      }
    } else {
      setWinner(null);
    }

    // Update last move
    const hist = newGame.history({ verbose: true });
    if (hist.length > 0) {
      setLastMove({ from: hist[hist.length - 1].from, to: hist[hist.length - 1].to });
    } else {
      setLastMove(null);
    }

    // Update captured pieces
    setCapturedPieces(calculateCapturedPieces(newGame));
  }, [game]);

  // Function to get valid moves for a square
  const getMoves = useCallback((square: Square) => {
    return game.moves({ square, verbose: true }).map(m => m.to);
  }, [game]);

  return {
    fen,
    turn,
    winner,
    inCheck,
    lastMove,
    makeMove,
    resetGame,
    undoMove,
    getMoves,
    history,
    material: calculateMaterial(game),
    capturedPieces
  };
}

function calculateMaterial(game: Chess) {
  const board = game.board();
  let whiteScore = 0;
  let blackScore = 0;

  const values: Record<string, number> = {
    p: 1, n: 3, b: 3, r: 5, q: 9, k: 0
  };

  board.forEach(row => {
    row.forEach(piece => {
      if (!piece) return;
      if (piece.color === 'w') {
        whiteScore += values[piece.type] || 0;
      } else {
        blackScore += values[piece.type] || 0;
      }
    });
  });

  return { w: whiteScore, b: blackScore };
}

function calculateCapturedPieces(game: Chess): CapturedPieces {
  const captured: CapturedPieces = { w: [], b: [] };
  const moves = game.history({ verbose: true });

  moves.forEach((move) => {
    if (move.captured) {
      // The player who made the move captured a piece
      captured[move.color].push(move.captured);
    }
  });

  return captured;
}
