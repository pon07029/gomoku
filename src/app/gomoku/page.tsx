'use client';

import React from 'react';
import { useGomoku } from '@/hooks/useGomoku';
import { GomokuBoard } from '@/components/GomokuBoard';
import { Undo2, RotateCcw, Trophy, AlertCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { 
    board, 
    turn, 
    winner, 
    placeStone, 
    resetGame, 
    undoMove, 
    lastMove,
    canUndo,
    checkRenjuValidity,
    warning
  } = useGomoku();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-stone-50 text-stone-900 leading-relaxed selection:bg-orange-100">
      <div className="max-w-4xl w-full flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 relative">
        
        {/* Back Button */}
        <Link href="/" className="absolute -top-12 left-0 flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors font-medium">
           <ArrowLeft className="w-4 h-4" /> Back to Menu
        </Link>
        
        {/* Left Column: Game Board */}
        <div className="flex-1 w-full max-w-[600px] flex flex-col items-center relative">
            
          {/* Toast Warning */}
          {warning && (
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-50 
                          bg-white/90 backdrop-blur-md border border-red-100 
                          text-stone-800 px-6 py-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] 
                          animate-in fade-in slide-in-from-top-4 duration-300
                          flex items-center gap-3">
                <div className="p-1 rounded-full bg-red-50">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                </div>
                <span className="font-medium text-sm tracking-wide">{warning}</span>
            </div>
          )}

          {/* Mobile Header (visible only on small screens) */}
          <div className="md:hidden mb-6 text-center">
            <h1 className="text-3xl font-bold text-stone-800 tracking-tight">Gomoku</h1>
            <p className="text-sm text-stone-500 font-medium">Renju Rules • Offline 2P</p>
          </div>

          <div className="relative group w-full">
            <GomokuBoard 
              board={board} 
              onCellClick={placeStone} 
              turn={turn} 
              lastMove={lastMove} 
              winner={winner}
              checkRenjuValidity={checkRenjuValidity}
            />
            
            {/* Winner Overlay (Desktop/Mobile unified) */}
            {winner && (
               <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 backdrop-blur-[2px] rounded-sm animate-in fade-in duration-300">
                  <div className="bg-white p-8 rounded-xl shadow-2xl flex flex-col items-center gap-4 transform scale-110 animate-in zoom-in-95 duration-200">
                     <Trophy className="w-12 h-12 text-yellow-500 animate-bounce" />
                     <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-stone-800 to-stone-500">
                        {winner === 'black' ? 'Black' : 'White'} Wins!
                     </h2>
                     <button 
                       onClick={resetGame}
                       className="mt-2 px-6 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-700 transition-colors shadow-lg font-medium"
                     >
                       Play Again
                     </button>
                  </div>
               </div>
            )}
          </div>
        </div>

        {/* Right Column: Dashboard / Controls */}
        <div className="w-full md:w-80 flex flex-col gap-6">
          
          {/* Desktop Header */}
          <div className="hidden md:block mb-2">
            <h1 className="text-4xl font-extrabold text-stone-800 tracking-tight">Gomoku</h1>
            <div className="flex items-center gap-2 mt-2">
               <span className="px-2 py-0.5 bg-stone-200 text-stone-600 text-xs font-bold rounded-full uppercase tracking-wider">Renju</span>
               <p className="text-sm text-stone-500 font-medium">Offline 2-Player</p>
            </div>
          </div>

          {/* Turn Indicator */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-4 transition-all">
            <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">Current Turn</div>
            <div className="flex items-center gap-4">
               {/* Black Indicator */}
               <div className={`flex flex-col items-center gap-2 transition-opacity duration-300 ${turn === 'black' ? 'opacity-100 scale-105' : 'opacity-40 grayscale'}`}>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 via-black to-black shadow-lg ring-4 ring-offset-2 ring-transparent transition-all" 
                       style={{ boxShadow: turn === 'black' ? '0 0 0 2px #292524' : 'none' }}></div>
                  <span className="font-semibold text-sm">Black</span>
               </div>
               
               <div className="w-8 h-[1px] bg-stone-300"></div>

               {/* White Indicator */}
               <div className={`flex flex-col items-center gap-2 transition-opacity duration-300 ${turn === 'white' ? 'opacity-100 scale-105' : 'opacity-40 grayscale'}`}>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white via-gray-100 to-gray-300 border border-gray-200 shadow-lg ring-4 ring-offset-2 ring-transparent transition-all"
                       style={{ boxShadow: turn === 'white' ? '0 0 0 2px #292524' : 'none' }}></div>
                  <span className="font-semibold text-sm">White</span>
               </div>
            </div>
          </div>



          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 mt-auto">
            <button 
              onClick={undoMove}
              disabled={!canUndo}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold hover:bg-stone-50 hover:border-stone-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-sm"
            >
              <Undo2 className="w-4 h-4" />
              Undo
            </button>
            <button 
              onClick={resetGame}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-stone-100 text-stone-600 font-semibold hover:bg-stone-200 hover:text-stone-800 transition-all active:scale-95 shadow-sm"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}
