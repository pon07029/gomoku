import React from 'react';
import { BoardState, Player, BOARD_SIZE } from '@/lib/gomokuLogic';

interface GomokuBoardProps {
  board: BoardState;
  onCellClick: (r: number, c: number) => void;
  turn: Player;
  lastMove: { r: number, c: number } | null;
  winner: Player | null;
  checkRenjuValidity?: (r: number, c: number) => { valid: boolean; message?: string };
}

export function GomokuBoard({ board, onCellClick, turn, lastMove, winner, checkRenjuValidity }: GomokuBoardProps) {
  // We can render a 15x15 grid.
  // Using typical Gomoku style: Lines are 1px, intersections are where stones go.
  // Stone size should be slightly smaller than cell size.
  
  return (
    <div className="relative p-3 bg-[#e4c59e] rounded-lg shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] overflow-hidden select-none border border-[#d6b48d]">
      {/* Wood Texture / Grain effect */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] PointerEvents-none mix-blend-multiply"></div>
      
      {/* Inner Bevel */}
      <div className="absolute inset-1 border border-[#f0d9b5]/30 rounded-[4px] pointer-events-none z-10"></div>

      <div 
        className="grid relative z-0"
        style={{
          gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
          width: '100%',
          aspectRatio: '1/1',
          maxWidth: '600px', 
        }}
      >
        {board.map((row, r) => (
          row.map((cell, c) => {
            const isLastMove = lastMove?.r === r && lastMove?.c === c;
            // Check forbidden only for empty cells if it's Black's turn and game is ongoing
            const isForbidden = !cell && !winner && turn === 'black' && checkRenjuValidity 
              ? !checkRenjuValidity(r, c).valid 
              : false;
            
            return (
              <div 
                key={`${r}-${c}`}
                className={`relative flex items-center justify-center group ${isForbidden ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                onClick={() => onCellClick(r, c)} // Allow click even if forbidden to trigger warning
              >
                {/* Horizontal Line */}
                <div className={`absolute w-full h-[1px] bg-slate-800/80 z-0 ${c === 0 ? 'left-1/2 w-1/2' : ''} ${c === BOARD_SIZE - 1 ? 'w-1/2 right-1/2 left-0' : 'left-0'}`}></div>
                {/* Vertical Line */}
                <div className={`absolute h-full w-[1px] bg-slate-800/80 z-0 ${r === 0 ? 'top-1/2 h-1/2' : ''} ${r === BOARD_SIZE - 1 ? 'h-1/2 bottom-1/2 top-0' : 'top-0'}`}></div>
                
                {/* Star Points (Hoshi) */}
                { isStarPoint(r, c) && (
                   <div className="absolute w-1.5 h-1.5 bg-slate-900 rounded-full z-0 transform translate-x-[-50%] translate-y-[-50%] top-1/2 left-1/2"></div>
                )}

                {/* Stone Rendering */}
                {cell && (
                  <div className={`
                    w-[85%] h-[85%] rounded-full z-10 transition-all duration-300 ease-out transform scale-100 shadow-[2px_4px_6px_rgba(0,0,0,0.4)]
                    ${cell === 'black' 
                      ? 'bg-gradient-to-br from-gray-700 via-black to-black' 
                      : 'bg-gradient-to-br from-white via-gray-100 to-gray-300 border border-gray-300/50'}
                  `}>
                     {/* Inner shine for realism */}
                     <div className="absolute top-1 left-2 w-1/3 h-1/3 bg-gradient-to-br from-white/30 to-transparent rounded-full filter blur-[1px]"></div>
                     
                     {/* Last Move Indicator */}
                     {isLastMove && (
                       <div className="absolute inset-0 border-2 border-red-500/80 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.6)]"></div>
                     )}
                  </div>
                )}

                {/* Forbidden Marker (X) */}
                {isForbidden && (
                   <div className="absolute z-10 text-red-600/60 font-sans text-lg font-bold select-none pointer-events-none">
                     ✕
                   </div>
                )}

                {/* Hover Guide (Ghost Stone) - Only if not forbidden */}
                {!cell && !winner && !isForbidden && (
                  <div className={`
                    hidden group-hover:block w-[70%] h-[70%] rounded-full z-10 opacity-40 transition-opacity
                    ${turn === 'black' ? 'bg-black' : 'bg-white shadow-sm'}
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

function isStarPoint(r: number, c: number) {
   // Standard 15x15 star points: (3,3), (3,11), (7,7), (11,3), (11,11)
   // 0-indexed: 3, 7, 11
   const stars = [3, 7, 11];
   return stars.includes(r) && stars.includes(c);
}
