import { useState, useCallback, useEffect } from 'react';
import { Chess, Move, Color, Square } from 'chess.js';

export function useChess() {
  const [game, setGame] = useState(new Chess());
  const [fen, setFen] = useState(game.fen());
  const [history, setHistory] = useState<string[]>([]);
  const [turn, setTurn] = useState<Color>('w');
  const [winner, setWinner] = useState<Color | 'draw' | null>(null);
  const [inCheck, setInCheck] = useState(false);
  const [lastMove, setLastMove] = useState<{from: string, to: string} | null>(null);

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
  }, []);

  const undoMove = useCallback(() => {
    game.undo();
    updateState();
    // After undo, last move handling is tricky. Simplest is to clear it or re-calculate.
    // chess.js history gives moves, we could look at last one.
    const hist = game.history({ verbose: true });
    if (hist.length > 0) {
        setLastMove({ from: hist[hist.length-1].from, to: hist[hist.length-1].to });
    } else {
        setLastMove(null);
    }
  }, [game, updateState]);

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
    history: game.history()
  };
}
