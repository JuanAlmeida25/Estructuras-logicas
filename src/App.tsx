import React, { useState, useEffect } from 'react';
import { MODULES_DATA } from './data/modulesData';
import { ModuleInfo } from './types';
import { Navbar } from './components/Navbar';
import { ModuleCard } from './components/ModuleCard';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { NotesDrawer } from './components/NotesDrawer';
import { Sparkles, CheckCircle2, GraduationCap, Flame, Terminal, BookOpenCheck } from 'lucide-react';

export default function App() {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<ModuleInfo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [filterDifficulty, setFilterDifficulty] = useState<string>('todos');

  // Load persistence
  useEffect(() => {
    const savedCompleted = localStorage.getItem('completed_programming_modules');
    if (savedCompleted) {
      try {
        setCompletedModules(JSON.parse(savedCompleted));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleToggleComplete = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    let updated: string[];
    if (completedModules.includes(id)) {
      updated = completedModules.filter((mId) => mId !== id);
    } else {
      updated = [...completedModules, id];
    }
    setCompletedModules(updated);
    localStorage.setItem('completed_programming_modules', JSON.stringify(updated));
  };

  const handleOpenModule = (module: ModuleInfo) => {
    setSelectedModule(module);
    setIsModalOpen(true);
  };

  const filteredModules = MODULES_DATA.filter((mod) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      query === '' ||
      mod.title.toLowerCase().includes(query) ||
      mod.shortDescription.toLowerCase().includes(query) ||
      mod.topics.some((t) => t.toLowerCase().includes(query)) ||
      mod.badge.toLowerCase().includes(query);

    if (!matchesSearch) return false;

    if (filterDifficulty === 'completados') return completedModules.includes(mod.id);
    if (filterDifficulty === 'pendientes') return !completedModules.includes(mod.id);
    if (filterDifficulty !== 'todos') return mod.difficulty.toLowerCase() === filterDifficulty.toLowerCase();

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        completedModules={completedModules}
        totalModules={MODULES_DATA.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenNotes={() => setIsNotesOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner de Bienvenida y Orientación estilo Sleek Interface */}
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-xl shadow-indigo-500/10 border border-indigo-500/20">
          <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" /> Elige tu Próximo Desafío
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Domina los Fundamentos de Java y la Lógica de Programación
            </h2>

            <p className="text-xs sm:text-sm text-indigo-100 opacity-95 leading-relaxed">
              Explora las <strong className="text-white font-bold">7 opciones de aprendizaje</strong> estructuradas para consolidar tus conocimientos. Cada módulo incluye teoría explicada, ejemplo Java, ejercicio práctico y un <strong className="text-white font-bold">simulador ejecutable en vivo</strong>.
            </p>

            <div className="pt-3 flex flex-wrap gap-4 text-xs text-indigo-100/90">
              <span className="flex items-center gap-1.5 bg-black/20 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/10">
                <GraduationCap className="w-4 h-4 text-indigo-200" /> 7 Módulos Temáticos
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/10">
                <Terminal className="w-4 h-4 text-indigo-200" /> Ejemplos de Código Java
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/10">
                <BookOpenCheck className="w-4 h-4 text-amber-300" /> Simulación de Algoritmos
              </span>
            </div>
          </div>
        </div>

        {/* Filtros de Módulos */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setFilterDifficulty('todos')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filterDifficulty === 'todos'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Todas las Opciones ({MODULES_DATA.length})
            </button>
            <button
              onClick={() => setFilterDifficulty('pendientes')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filterDifficulty === 'pendientes'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Pendientes ({MODULES_DATA.length - completedModules.length})
            </button>
            <button
              onClick={() => setFilterDifficulty('completados')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filterDifficulty === 'completados'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Completados ({completedModules.length})
            </button>
          </div>

          <div className="text-xs text-slate-400">
            Mostrando <strong className="text-slate-200">{filteredModules.length}</strong> de {MODULES_DATA.length} módulos
          </div>
        </div>

        {/* Grid de Módulos */}
        {filteredModules.length === 0 ? (
          <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl p-12 text-center text-slate-500 space-y-3">
            <p className="text-sm">No se encontraron opciones de aprendizaje que coincidan con los filtros.</p>
            <button
              onClick={() => { setSearchQuery(''); setFilterDifficulty('todos'); }}
              className="text-xs text-indigo-400 hover:underline font-medium"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => (
              <ModuleCard
                key={module.id}
                module={module}
                isCompleted={completedModules.includes(module.id)}
                onToggleComplete={handleToggleComplete}
                onSelectModule={handleOpenModule}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer Sleek Style */}
      <footer className="border-t border-slate-800 py-4 px-8 bg-slate-950 text-[10px] text-slate-500 uppercase tracking-[0.2em] flex flex-col sm:flex-row items-center justify-between gap-2 mt-12">
        <span>&copy; 2024 LEARNING SYSTEMS INTERFACE • PROGRAMMING MASTERY ROADMAP</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
            <span>7 Opciones Disponibles</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span>Status: Listo</span>
          </div>
        </div>
      </footer>

      {/* Detail Modal & Notes Drawer */}
      <ModuleDetailModal
        module={selectedModule}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isCompleted={selectedModule ? completedModules.includes(selectedModule.id) : false}
        onToggleComplete={(id) => handleToggleComplete(id)}
      />

      <NotesDrawer
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
      />
    </div>
  );
}
