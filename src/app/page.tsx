import React from 'react';
import Link from 'next/link';
import { Grid3x3, Crown } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-stone-50 text-stone-900 selection:bg-orange-100">
      <div className="max-w-4xl w-full flex flex-col items-center gap-12">
        
        <div className="text-center space-y-4">
           <h1 className="text-5xl font-extrabold text-stone-800 tracking-tight">Game Suite</h1>
           <p className="text-xl text-stone-500 font-medium">Select a game to begin</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
           {/* Gomoku Card */}
           <Link href="/gomoku" className="group relative overflow-hidden rounded-3xl bg-white shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 transform hover:-translate-y-2 border border-stone-100/50">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700"></div>
              
              <div className="p-12 flex flex-col items-center gap-8 relative z-10">
                 <div className="w-24 h-24 bg-stone-50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner border border-stone-100">
                    <Grid3x3 className="w-12 h-12 text-stone-700" strokeWidth={1.5} />
                 </div>
                 <div className="text-center space-y-3">
                    <h2 className="text-3xl font-bold text-stone-800 tracking-tight group-hover:text-amber-900 transition-colors">Gomoku</h2>
                    <p className="text-stone-500 font-medium">Renju Rules • 5-in-a-row</p>
                 </div>
                 <div className="mt-2 px-8 py-3 bg-stone-900 text-white rounded-full text-sm font-semibold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-lg">
                    Play Now
                 </div>
              </div>
           </Link>

           {/* Chess Card */}
           <Link href="/chess" className="group relative overflow-hidden rounded-3xl bg-white shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 transform hover:-translate-y-2 border border-stone-100/50">
              <div className="absolute inset-0 bg-gradient-to-br from-stone-100 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-stone-200 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700"></div>

              <div className="p-12 flex flex-col items-center gap-8 relative z-10">
                 <div className="w-24 h-24 bg-stone-50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-inner border border-stone-100">
                    <Crown className="w-12 h-12 text-stone-700" strokeWidth={1.5} />
                 </div>
                 <div className="text-center space-y-3">
                    <h2 className="text-3xl font-bold text-stone-800 tracking-tight group-hover:text-stone-900 transition-colors">Chess</h2>
                    <p className="text-stone-500 font-medium">Standard • 2-Player</p>
                 </div>
                 <div className="mt-2 px-8 py-3 bg-stone-900 text-white rounded-full text-sm font-semibold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-lg">
                    Play Now
                 </div>
              </div>
           </Link>
        </div>

      </div>
    </main>
  );
}
