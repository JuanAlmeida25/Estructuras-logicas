import React, { useState } from 'react';
import { ModuleInfo } from '../types';
import { X, BookOpen, Code2, Play, CheckCircle2, Copy, Check, Dumbbell, Sparkles, AlertTriangle, Lightbulb, Cpu, Layers } from 'lucide-react';
import { Option1Simulator } from './simulators/Option1Simulator';
import { Option2Simulator } from './simulators/Option2Simulator';
import { Option3Simulator } from './simulators/Option3Simulator';
import { Option4Simulator } from './simulators/Option4Simulator';
import { Option5Simulator } from './simulators/Option5Simulator';
import { Option6Simulator } from './simulators/Option6Simulator';
import { Option7Simulator } from './simulators/Option7Simulator';

interface ModuleDetailModalProps {
  module: ModuleInfo | null;
  isOpen: boolean;
  onClose: () => void;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
}

export const ModuleDetailModal: React.FC<ModuleDetailModalProps> = ({
  module,
  isOpen,
  onClose,
  isCompleted,
  onToggleComplete,
}) => {
  const [activeTab, setActiveTab] = useState<'theory' | 'code' | 'simulator' | 'exercise'>('theory');
  const [copiedCode, setCopiedCode] = useState(false);

  // Reset tab to 'theory' when a new module is opened
  React.useEffect(() => {
    if (isOpen) {
      setActiveTab('theory');
    }
  }, [isOpen, module?.id]);

  if (!isOpen || !module) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const renderSimulator = () => {
    switch (module.id) {
      case 'opcion-1': return <Option1Simulator />;
      case 'opcion-2': return <Option2Simulator />;
      case 'opcion-3': return <Option3Simulator />;
      case 'opcion-4': return <Option4Simulator />;
      case 'opcion-5': return <Option5Simulator />;
      case 'opcion-6': return <Option6Simulator />;
      case 'opcion-7': return <Option7Simulator />;
      default: return <Option1Simulator />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Header Modal */}
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/30 px-2.5 py-1 rounded-md">
              OPCIÓN {module.number}
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                {module.title}
              </h2>
              <p className="text-xs text-slate-400 font-normal">{module.badge} • Dificultad: {module.difficulty}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleComplete(module.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                isCompleted
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Completado' : 'Marcar Completado'}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-900 border-b border-slate-800 px-5 pt-2 flex overflow-x-auto gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('theory')}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'theory'
                ? 'border-indigo-500 text-indigo-400 bg-slate-950/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Teoría y Conceptos
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'code'
                ? 'border-indigo-500 text-indigo-400 bg-slate-950/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Código Java de Ejemplo
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'simulator'
                ? 'border-indigo-500 text-indigo-400 bg-slate-950/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Simulador Interactivo en Vivo
          </button>

          <button
            onClick={() => setActiveTab('exercise')}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'exercise'
                ? 'border-indigo-500 text-indigo-400 bg-slate-950/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5" />
            Ejercicio Práctico Sugerido
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {/* TAB 1: SIMULADOR INTERACTIVO */}
          {activeTab === 'simulator' && (
            <div>
              <div className="mb-3 text-xs text-slate-400 flex items-center justify-between">
                <span>Interactúa directamente con el simulador ejecutable de la Opción {module.number}:</span>
                <span className="text-indigo-400 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Entorno Interactivo
                </span>
              </div>
              {renderSimulator()}
            </div>
          )}

          {/* TAB 2: TEORIA Y CONCEPTOS */}
          {activeTab === 'theory' && (
            <div className="space-y-6">
              {/* Resumen General */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-sm font-bold text-indigo-400">Resumen General de la Opción {module.number}</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {module.theoryContent.summary}
                </p>
              </div>

              {/* Puntos Clave */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-400" /> Puntos Clave a Dominar:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {module.theoryContent.keyPoints.map((point, idx) => (
                    <div key={idx} className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 text-xs text-slate-200 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-normal">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Secciones Teóricas Detalladas */}
              {module.theoryContent.detailedSections && module.theoryContent.detailedSections.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> Profundización Teórica y Conceptos Clave:
                  </h3>
                  <div className="space-y-3">
                    {module.theoryContent.detailedSections.map((sec, idx) => (
                      <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800/90 space-y-2.5">
                        <h4 className="text-xs font-bold text-slate-100 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                          {sec.title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {sec.content}
                        </p>
                        {sec.codeSnippet && (
                          <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                            <pre>{sec.codeSnippet}</pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Errores Comunes y Mitigación */}
              {module.theoryContent.commonPitfalls && module.theoryContent.commonPitfalls.length > 0 && (
                <div className="bg-amber-950/20 border border-amber-900/50 p-4 rounded-xl space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400" /> Errores Comunes en Código (Pitfalls):
                  </h3>
                  <ul className="space-y-2">
                    {module.theoryContent.commonPitfalls.map((pitfall, idx) => (
                      <li key={idx} className="text-xs text-amber-200/90 flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{pitfall}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Buenas Prácticas */}
              {module.theoryContent.bestPractices && module.theoryContent.bestPractices.length > 0 && (
                <div className="bg-emerald-950/20 border border-emerald-900/50 p-4 rounded-xl space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-emerald-400" /> Buenas Prácticas Recomendadas:
                  </h3>
                  <ul className="space-y-2">
                    {module.theoryContent.bestPractices.map((bp, idx) => (
                      <li key={idx} className="text-xs text-emerald-200/90 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Notas de Complejidad */}
              {module.theoryContent.complexityNotes && (
                <div className="bg-indigo-950/30 border border-indigo-900/50 p-3.5 rounded-xl flex items-center gap-3 text-xs text-indigo-200">
                  <Cpu className="w-5 h-5 text-indigo-400 shrink-0" />
                  <div>
                    <span className="font-bold text-indigo-300">Rendimiento y Complejidad (Big O): </span>
                    {module.theoryContent.complexityNotes}
                  </div>
                </div>
              )}

              {/* Explicación Algorítmica General */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Explicación del Algoritmo:
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {module.theoryContent.explanation}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: CODIGO JAVA */}
          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">Ejemplo completo en Java (JDK 17+)</span>
                <button
                  onClick={() => handleCopy(module.theoryContent.codeExampleJava)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1.5"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-indigo-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCode ? '¡Copiado!' : 'Copiar Código'}
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
                <pre>{module.theoryContent.codeExampleJava}</pre>
              </div>
            </div>
          )}

          {/* TAB 4: EJERCICIO PRACTICO */}
          {activeTab === 'exercise' && (
            <div className="space-y-5">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase text-indigo-400 bg-indigo-950/80 border border-indigo-800 px-2 py-0.5 rounded">
                  Ejercicio Sugerido
                </span>
                <h3 className="text-base font-bold text-white">{module.suggestedExerciseTitle}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {module.suggestedExerciseDescription}
                </p>
              </div>

              {module.exercisesList && module.exercisesList.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Batería de Retos Adicionales de esta Opción:
                  </h4>
                  <div className="space-y-3">
                    {module.exercisesList.map((ex) => (
                      <div key={ex.id} className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                        <h5 className="text-xs font-bold text-amber-400">{ex.title}</h5>
                        <p className="text-xs text-slate-300">{ex.description}</p>
                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-300 overflow-x-auto">
                          <pre>{ex.solutionSnippetJava}</pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
