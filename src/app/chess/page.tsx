'use client';

import React, { useState, useEffect } from 'react';
import { useChess } from '@/hooks/useChess';
import { ChessBoard } from '@/components/ChessBoard';
import { ChessPieces } from '@/components/ChessPieces';
import { Undo2, RotateCcw, Trophy, Crown, ArrowLeft, Moon, Sun } from 'lucide-react';
import Link from 'next/link';

export default function ChessPage() {
  const { 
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
    material,
    capturedPieces
  } = useChess();

  // Theme State
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Calculate advantage
  const whiteAdvantage = Math.max(0, material.w - material.b);
  const blackAdvantage = Math.max(0, material.b - material.w);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground leading-relaxed selection:bg-orange-500/30 transition-colors duration-300">
      <div className="max-w-4xl w-full flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 relative">
        
        {/* Navigation & Controls */}
        <div className="absolute -top-16 left-0 right-0 flex items-center justify-between w-full">
           <Link href="/" className="flex items-center gap-2 text-stone-500 hover:text-foreground transition-colors font-medium">
              <ArrowLeft className="w-4 h-4" /> Back to Menu
           </Link>

           <button 
             onClick={() => setIsDark(!isDark)}
             className="p-2 rounded-full bg-card border border-border hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors shadow-sm"
             aria-label="Toggle Dark Mode"
           >
             {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
           </button>
        </div>
        
        {/* Left Column: Game Board */}
        <div className="flex-1 w-full max-w-[600px] flex flex-col items-center">
            
          {/* Mobile Header */}
          <div className="md:hidden mb-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight mb-1">Chess</h1>
            <div className="flex items-center justify-center gap-4 text-sm font-medium text-stone-500">
               {whiteAdvantage > 0 && <span className="text-green-600">+ {whiteAdvantage}</span>}
               <span>vs</span>
               {blackAdvantage > 0 && <span className="text-green-600">+ {blackAdvantage}</span>}
            </div>
          </div>

          <div className="relative group w-full">
            <ChessBoard 
               fen={fen}
               onMove={makeMove}
               turn={turn}
               getMoves={getMoves}
               lastMove={lastMove}
               inCheck={inCheck}
               winner={winner}
            />
            
            {/* Winner Overlay */}
            {winner && (
               <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-[2px] rounded-lg animate-in fade-in duration-300">
                  <div className="bg-card p-8 rounded-xl shadow-2xl flex flex-col items-center gap-4 transform scale-110 animate-in zoom-in-95 duration-200 border border-border">
                     <Trophy className="w-12 h-12 text-yellow-500 animate-bounce" />
                     <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-stone-800 to-stone-500 dark:from-stone-100 dark:to-stone-400">
                        {winner === 'draw' ? 'Draw!' : (winner === 'w' ? 'White Wins!' : 'Black Wins!')}
                     </h2>
                     <button 
                       onClick={resetGame}
                       className="mt-2 px-6 py-2 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-lg hover:opacity-90 transition-opacity shadow-lg font-medium"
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
            <div className="flex items-center justify-between">
               <h1 className="text-4xl font-extrabold tracking-tight">Chess</h1>
            </div>
            <div className="flex items-center gap-2 mt-2">
               <span className="px-2 py-0.5 bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-xs font-bold rounded-full uppercase tracking-wider">Standard</span>
               <p className="text-sm text-stone-500 font-medium">Offline 2-Player</p>
            </div>
          </div>

          {/* Turn & Score Indicator */}
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center gap-6 transition-all">
            <div className="w-full flex justify-between items-center px-2">
                <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">Scoreboard</div>
            </div>
            
            <div className="flex items-center justify-between w-full gap-4">
               {/* White Indicator */}
               <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${turn === 'w' ? 'opacity-100 scale-105' : 'opacity-50'}`}>
                  <div className="w-14 h-14 rounded-full bg-white border border-stone-200 dark:border-stone-700 shadow-md flex items-center justify-center relative">
                     <Crown className={`w-7 h-7 text-stone-800 ${turn === 'w' && !winner ? 'animate-pulse' : ''}`} />
                     {turn === 'w' && <div className="absolute -bottom-1 w-12 h-1 bg-stone-800 rounded-full" />}
                  </div>
                  <div className="text-center h-12 flex flex-col justify-center">
                     <span className="text-xs font-medium text-stone-500 uppercase block">White</span>
                     {whiteAdvantage > 0 && (
                        <span className="inline-block px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full mt-1">
                           +{whiteAdvantage}
                        </span>
                     )}
                  </div>
               </div>
               
               <div className="h-12 w-[1px] bg-border"></div>

               {/* Black Indicator */}
               <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${turn === 'b' ? 'opacity-100 scale-105' : 'opacity-50'}`}>
                  <div className="w-14 h-14 rounded-full bg-stone-900 border border-stone-700 shadow-md flex items-center justify-center relative">
                     <Crown className={`w-7 h-7 text-stone-100 ${turn === 'b' && !winner ? 'animate-pulse' : ''}`} />
                     {turn === 'b' && <div className="absolute -bottom-1 w-12 h-1 bg-stone-100 rounded-full" />}
                  </div>
                  <div className="text-center h-12 flex flex-col justify-center">
                     <span className="text-xs font-medium text-stone-500 uppercase block">Black</span>
                     {blackAdvantage > 0 && (
                        <span className="inline-block px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full mt-1">
                           +{blackAdvantage}
                        </span>
                     )}
                  </div>
               </div>
            </div>
            
            {/* Check Indicator */}
            {inCheck && !winner && (
               <div className="w-full px-3 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-bold rounded-lg animate-pulse border border-red-200 dark:border-red-800/50 text-center">
                  ⚠️ King is in Check!
               </div>
            )}
          </div>
          
          {/* Captured Pieces Display */}
          <div className="bg-card p-4 rounded-xl shadow-sm border border-border">
             <div className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Captured Pieces</div>
             
             <div className="space-y-3">
                {/* White's Captures */}
                <div>
                   <div className="text-xs font-medium text-stone-500 mb-1.5 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-white border border-stone-300"></div>
                      White ({capturedPieces.w.length})
                   </div>
                   <div className="flex flex-wrap gap-1 min-h-[28px] items-center">
                      {capturedPieces.w.length > 0 ? (
                         capturedPieces.w.map((piece, idx) => (
                            <div key={idx} className="w-6 h-6 opacity-70">
                               {ChessPieces.b[piece]}
                            </div>
                         ))
                      ) : (
                         <span className="text-xs text-stone-400 italic">None</span>
                      )}
                   </div>
                </div>
                
                {/* Black's Captures */}
                <div>
                   <div className="text-xs font-medium text-stone-500 mb-1.5 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-stone-900 border border-stone-700"></div>
                      Black ({capturedPieces.b.length})
                   </div>
                   <div className="flex flex-wrap gap-1 min-h-[28px] items-center">
                      {capturedPieces.b.length > 0 ? (
                         capturedPieces.b.map((piece, idx) => (
                            <div key={idx} className="w-6 h-6 opacity-70">
                               {ChessPieces.w[piece]}
                            </div>
                         ))
                      ) : (
                         <span className="text-xs text-stone-400 italic">None</span>
                      )}
                   </div>
                </div>
             </div>
          </div>
          
          {/* Note: "Last Moves" removed as requested */}

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 mt-auto">
            <button 
              onClick={undoMove}
              disabled={history.length === 0}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-card border border-border text-foreground font-semibold hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-sm"
            >
              <Undo2 className="w-4 h-4" />
              Undo
            </button>
            <button 
              onClick={resetGame}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-semibold hover:bg-stone-200 dark:hover:bg-stone-700 hover:text-stone-800 dark:hover:text-white transition-all active:scale-95 shadow-sm"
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
