import React, { useState, useEffect } from 'react';
import { ChessPieces } from './ChessPieces';
import { Chess, Square, PieceSymbol, Color } from 'chess.js';

interface ChessBoardProps {
  fen: string;
  onMove: (from: string, to: string) => boolean;
  turn: 'w' | 'b';
  getMoves: (square: Square) => string[];
  lastMove: { from: string, to: string } | null;
  inCheck: boolean;
  winner: string | null;
}

type Piece = { type: PieceSymbol; color: Color } | null;

export function ChessBoard({ fen, onMove, turn, getMoves, lastMove, inCheck, winner }: ChessBoardProps) {
  const [board, setBoard] = useState<Piece[][]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [validMoves, setValidMoves] = useState<string[]>([]);

  useEffect(() => {
     // Reconstruct board from FEN
     const tempGame = new Chess(fen);
     setBoard(tempGame.board());
     // Reset selection on external change (like undo or reset)
     setSelected(null);
     setValidMoves([]);
  }, [fen]);

  const handleSquareClick = (r: number, c: number) => {
    if (winner) return;

    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    const square = (files[c] + ranks[r]) as Square;

    // If already selected, try to move
    if (selected) {
      if (square === selected) {
        setSelected(null);
        setValidMoves([]);
        return;
      }
      
      const success = onMove(selected, square);
      if (success) {
        setSelected(null);
        setValidMoves([]);
      } else {
        // If clicked on own piece, change selection
        const piece = board[r][c];
        if (piece && piece.color === turn) {
           setSelected(square);
           setValidMoves(getMoves(square));
        } else {
           setSelected(null);
           setValidMoves([]);
        }
      }
    } else {
      // Select piece
      const piece = board[r][c];
      if (piece && piece.color === turn) {
        setSelected(square);
        setValidMoves(getMoves(square));
      }
    }
  };

  return (
    <div className="relative p-3 bg-[#e4c59e] rounded-lg shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] overflow-hidden select-none border border-[#d6b48d]">
       {/* Wood Texture */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] PointerEvents-none mix-blend-multiply"></div>

      <div className="grid grid-cols-8 grid-rows-8 w-full max-w-[600px] aspect-square relative box-border rounded-sm overflow-hidden shadow-inner border border-[#8b5a2b]/30">
        {board.map((row, r) => (
          row.map((piece, c) => {
            const isBlackSquare = (r + c) % 2 === 1;
            const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
            const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
            const squareName = files[c] + ranks[r];
            
            const isSelected = selected === squareName;
            const isValidMove = validMoves.includes(squareName);
            const isLastMove = lastMove && (lastMove.from === squareName || lastMove.to === squareName);
            const isKingInCheck = inCheck && piece?.type === 'k' && piece?.color === turn;

            return (
              <div 
                key={squareName}
                onClick={() => handleSquareClick(r, c)}
                className={`
                  relative flex items-center justify-center
                  ${isBlackSquare ? 'bg-[#b08b68]' : 'bg-[#eecfa1]'}
                  ${isSelected ? '!bg-[#fef08a] !shadow-[inset_0_0_15px_rgba(0,0,0,0.1)]' : ''}
                  ${isLastMove ? '!bg-[#dada5c] !opacity-90' : ''}
                  ${isKingInCheck ? '!bg-red-400/80' : ''}
                  cursor-pointer transition-colors duration-150
                `}
              >
                 {/* Rank/File Labels */}
                 {c === 0 && <span className={`absolute top-0.5 left-1 text-[9px] font-bold ${isBlackSquare ? 'text-[#eecfa1]/70' : 'text-[#b08b68]/70'}`}>{ranks[r]}</span>}
                 {r === 7 && <span className={`absolute bottom-0 right-1 text-[9px] font-bold ${isBlackSquare ? 'text-[#eecfa1]/70' : 'text-[#b08b68]/70'}`}>{files[c]}</span>}

                 {/* Piece */}
                 {piece && (
                   <div className="w-[85%] h-[85%] z-10 hover:scale-110 transition-transform duration-200 drop-shadow-sm">
                     {ChessPieces[piece.color as 'w'|'b'][piece.type as keyof typeof ChessPieces['w']]}
                   </div>
                 )}

                 {/* Move Hint */}
                 {isValidMove && (
                   <div className={`
                      absolute z-20 pointer-events-none
                      ${piece 
                        ? 'border-[3px] border-stone-800/20 w-full h-full rounded-none' 
                        : 'w-3 h-3 bg-stone-800/20 rounded-full'
                      }
                   `}></div>
                 )}
              </div>
            );
          })
        ))}
      </div>
    </div>
  );
}
