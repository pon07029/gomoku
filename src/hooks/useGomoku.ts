import { useState, useCallback } from 'react';
import { 
  BoardState, 
  Player, 
  BOARD_SIZE, 
  checkWinner, 
  checkRenjuValidity 
} from '@/lib/gomokuLogic';

export type GameStatus = 'playing' | 'won' | 'draw';

interface HistoryState {
  board: BoardState;
  turn: Player;
}

export function useGomoku() {
  // Initialize empty board
  const createEmptyBoard = (): BoardState => 
    Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));

  const [board, setBoard] = useState<BoardState>(createEmptyBoard());
  const [turn, setTurn] = useState<Player>('black');
  const [winner, setWinner] = useState<Player | null>(null);
  const [history, setHistory] = useState<HistoryState[]>([]);
  const [lastMove, setLastMove] = useState<{r: number, c: number} | null>(null);
  const [winningLine, setWinningLine] = useState<{r: number, c: number}[] | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setTurn('black');
    setWinner(null);
    setHistory([]);
    setLastMove(null);
    setWinningLine(null);
    setWarning(null);
  }, []);

  const undoMove = useCallback(() => {
    if (history.length === 0 || winner) return;
    setWarning(null);

    const previousState = history[history.length - 1];
    const newHistory = history.slice(0, -1);
    
    setBoard(previousState.board);
    setTurn(previousState.turn);
    setHistory(newHistory);
    setLastMove(null); 
  }, [history, winner]);

  const placeStone = useCallback((r: number, c: number) => {
    if (winner || board[r][c] !== null) return;
    setWarning(null); // Clear previous warnings

    // Renju Validation for Black
    if (turn === 'black') {
      const { valid, message } = checkRenjuValidity(board, r, c, 'black');
      if (!valid) {
        setWarning(message || "Invalid move");
        // Clear warning after 3 seconds
        setTimeout(() => setWarning(null), 3000);
        return;
      }
    }

    // Save current state to history before modifying
    setHistory(prev => [...prev, { board: [...board.map(row => [...row])], turn }]);

    // Update board
    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = turn;
    setBoard(newBoard);
    setLastMove({ r, c });

    // Check Win
    if (checkWinner(newBoard, turn)) {
      setWinner(turn);
    } else {
      setTurn(prev => prev === 'black' ? 'white' : 'black');
    }
  }, [board, turn, winner]);

  return {
    board,
    turn,
    winner,
    placeStone,
    resetGame,
    undoMove,
    lastMove,
    canUndo: history.length > 0 && !winner,
    checkRenjuValidity: (r: number, c: number) => checkRenjuValidity(board, r, c, turn),
    warning
  };
}
