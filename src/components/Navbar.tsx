import React from 'react';
import { BookOpen, Search, CheckCircle2, StickyNote, Award } from 'lucide-react';

interface NavbarProps {
  completedModules: string[];
  totalModules: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenNotes: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  completedModules,
  totalModules,
  searchQuery,
  setSearchQuery,
  onOpenNotes,
}) => {
  const percent = Math.round((completedModules.length / totalModules) * 100);

  return (
    <header className="bg-slate-900/80 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md shadow-lg shadow-indigo-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Header */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Programming Mastery
              <span className="text-[10px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full font-semibold">
                / Roadmap Java
              </span>
            </h1>
            <p className="text-xs text-slate-400">Ruta de aprendizaje interactiva con 7 opciones fundamentales</p>
          </div>
        </div>

        {/* Búsqueda y Barra de Progreso */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar (ej. HashMap, MCD, POO)..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Notes Trigger */}
          <button
            onClick={onOpenNotes}
            className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700/80 transition-colors flex items-center gap-1.5 shrink-0"
            title="Cuaderno de Notas"
          >
            <StickyNote className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Cuaderno de Notas</span>
          </button>

          {/* Progress Pill */}
          <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-2 shrink-0">
            <Award className="w-4 h-4 text-indigo-400" />
            <div className="text-right">
              <div className="text-[10px] text-slate-400 font-medium">
                Progreso: {completedModules.length}/{totalModules}
              </div>
              <div className="w-20 bg-slate-800 h-1.5 rounded-full overflow-hidden mt-0.5">
                <div
                  className="bg-indigo-500 h-full transition-all duration-500"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
            </div>
            <span className="text-xs font-bold text-indigo-400 font-mono ml-1">{percent}%</span>
          </div>
        </div>
      </div>
    </header>
  );
};
