import React from 'react';
import { ModuleInfo } from '../types';
import { Database, Code2, LayoutGrid, Cpu, Box, FileText, Dumbbell, CheckCircle2, Clock, ArrowRight, PlayCircle } from 'lucide-react';

interface ModuleCardProps {
  module: ModuleInfo;
  isCompleted: boolean;
  onToggleComplete: (id: string, e: React.MouseEvent) => void;
  onSelectModule: (module: ModuleInfo) => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  isCompleted,
  onToggleComplete,
  onSelectModule,
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Database': return <Database className="w-5 h-5 text-emerald-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-indigo-400" />;
      case 'LayoutGrid': return <LayoutGrid className="w-5 h-5 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'Box': return <Box className="w-5 h-5 text-purple-400" />;
      case 'FileText': return <FileText className="w-5 h-5 text-rose-400" />;
      case 'Dumbbell': return <Dumbbell className="w-5 h-5 text-teal-400" />;
      default: return <Code2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  const getDifficultyColor = (diff: ModuleInfo['difficulty']) => {
    switch (diff) {
      case 'Fácil': return 'bg-emerald-950/80 text-emerald-400 border-emerald-800';
      case 'Intermedio': return 'bg-amber-950/80 text-amber-400 border-amber-800';
      case 'Avanzado': return 'bg-purple-950/80 text-purple-400 border-purple-800';
    }
  };

  return (
    <div
      onClick={() => onSelectModule(module)}
      className={`group cursor-pointer bg-slate-900 hover:bg-slate-850 border rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between relative shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-0.5 ${
        isCompleted ? 'border-indigo-500/60 bg-indigo-950/20' : 'border-slate-800 hover:border-indigo-500/50'
      }`}
    >
      <div>
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 group-hover:border-indigo-500/30 transition-colors">
              {getIcon(module.iconName)}
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400">
                Opción {module.number}
              </span>
              <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-1">
                {module.title}
              </h3>
            </div>
          </div>

          <button
            onClick={(e) => onToggleComplete(module.id, e)}
            className={`p-1.5 rounded-lg border transition-all ${
              isCompleted
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-950 text-slate-600 border-slate-800 hover:text-slate-300'
            }`}
            title={isCompleted ? 'Marcado como completado' : 'Marcar como completado'}
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>

        {/* Badge & Meta */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full border border-slate-700/80 font-medium">
            {module.badge}
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${getDifficultyColor(module.difficulty)}`}>
            {module.difficulty}
          </span>
          <span className="text-[10px] text-slate-400 flex items-center gap-1 ml-auto">
            <Clock className="w-3 h-3 text-slate-500" /> {module.estimatedMinutes} min
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {module.shortDescription}
        </p>

        {/* Topics List */}
        <div className="space-y-1 mb-4 pt-3 border-t border-slate-800/80">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Temas Clave Incluidos:
          </div>
          {module.topics.slice(0, 3).map((topic, idx) => (
            <div key={idx} className="text-[11px] text-slate-300 flex items-center gap-1.5 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
              <span className="truncate">{topic}</span>
            </div>
          ))}
          {module.topics.length > 3 && (
            <div className="text-[10px] text-slate-500 font-mono">
              + {module.topics.length - 3} temas adicionales
            </div>
          )}
        </div>
      </div>

      {/* Footer Action */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-medium text-indigo-400 group-hover:text-indigo-300">
        <span className="flex items-center gap-1.5">
          <PlayCircle className="w-4 h-4" />
          Estudiar &amp; Probar Simulador
        </span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </div>
  );
};
