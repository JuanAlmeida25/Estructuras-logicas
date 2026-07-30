import React, { useState, useEffect } from 'react';
import { Cpu, Play, Pause, RotateCcw, FastForward, CheckCircle2 } from 'lucide-react';

export const Option4Simulator: React.FC = () => {
  // Bubble Sort state
  const [initialArray, setInitialArray] = useState<number[]>([64, 34, 25, 12, 22, 11, 90]);
  const [array, setArray] = useState<number[]>([64, 34, 25, 12, 22, 11, 90]);
  
  const [activeCompare, setActiveCompare] = useState<[number, number] | null>(null);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [swappedInStep, setSwappedInStep] = useState<boolean>(false);
  
  const [stepMessage, setStepMessage] = useState<string>('Haz clic en "Paso a Paso" o "Auto Play" para iniciar la animación.');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Other Algorithmic Solvers State
  const [activeTab, setActiveTab] = useState<'burbuja' | 'fizzbuzz' | 'binarySearch' | 'fibonacci'>('burbuja');

  const [fizzLimit, setFizzLimit] = useState<number>(15);
  const [fizzOutput, setFizzOutput] = useState<string[]>([]);

  const [binArray] = useState<number[]>([5, 12, 18, 23, 31, 42, 56, 67, 89, 94]);
  const [binTarget, setBinTarget] = useState<number>(42);
  const [binSteps, setBinSteps] = useState<string[]>([]);

  const [fiboN, setFiboN] = useState<number>(10);
  const [fiboResult, setFiboResult] = useState<{ series: number[]; nth: number } | null>(null);

  // Bubble sort step-by-step generator logic
  const [iState, setIState] = useState<number>(0);
  const [jState, setJState] = useState<number>(0);

  const resetBubbleSort = () => {
    setArray([...initialArray]);
    setIState(0);
    setJState(0);
    setActiveCompare(null);
    setSortedIndices([]);
    setSwappedInStep(false);
    setIsFinished(false);
    setIsPlaying(false);
    setStepMessage('Visualizador reiniciado a estado inicial.');
  };

  const nextBubbleStep = () => {
    if (isFinished) return;

    const n = array.length;
    let currentArr = [...array];
    let i = iState;
    let j = jState;

    if (i < n - 1) {
      setActiveCompare([j, j + 1]);

      if (currentArr[j] > currentArr[j + 1]) {
        // Swap
        const temp = currentArr[j];
        currentArr[j] = currentArr[j + 1];
        currentArr[j + 1] = temp;
        setArray(currentArr);
        setSwappedInStep(true);
        setStepMessage(`Comparando [${j}] (${temp}) > [${j + 1}] (${currentArr[j]}): ¡Intercambio realizado!`);
      } else {
        setSwappedInStep(false);
        setStepMessage(`Comparando [${j}] (${currentArr[j]}) <= [${j + 1}] (${currentArr[j + 1]}): En orden correcto.`);
      }

      // Increment j
      if (j + 1 < n - i - 1) {
        setJState(j + 1);
      } else {
        // Passed through whole array segment, last element of this pass is now sorted
        const newSorted = [...sortedIndices, n - i - 1];
        setSortedIndices(newSorted);
        setIState(i + 1);
        setJState(0);
      }
    } else {
      setSortedIndices(Array.from({ length: n }, (_, idx) => idx));
      setActiveCompare(null);
      setIsFinished(true);
      setIsPlaying(false);
      setStepMessage('¡Algoritmo de Ordenamiento Burbuja completado con éxito!');
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && !isFinished) {
      timer = setTimeout(() => {
        nextBubbleStep();
      }, 600);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, isFinished, iState, jState, array]);

  // Solver: FizzBuzz
  const runFizzBuzz = () => {
    const res: string[] = [];
    for (let k = 1; k <= fizzLimit; k++) {
      if (k % 3 === 0 && k % 5 === 0) res.push(`${k}: FizzBuzz`);
      else if (k % 3 === 0) res.push(`${k}: Fizz`);
      else if (k % 5 === 0) res.push(`${k}: Buzz`);
      else res.push(`${k}`);
    }
    setFizzOutput(res);
  };

  // Solver: Binary Search
  const runBinarySearch = () => {
    const steps: string[] = [];
    let low = 0;
    let high = binArray.length - 1;
    let found = false;

    steps.push(`Array ordenado: [${binArray.join(', ')}]`);
    steps.push(`Buscando valor clave: ${binTarget}`);

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      steps.push(`-> Rango [${low}..${high}], Centro Mid = ${mid} (Valor: ${binArray[mid]})`);

      if (binArray[mid] === binTarget) {
        steps.push(`-> ¡Éxito! Valor encontrado en índice [${mid}].`);
        found = true;
        break;
      } else if (binArray[mid] < binTarget) {
        steps.push(`-> ${binArray[mid]} < ${binTarget}. Descartando mitad izquierda. Nuevo low = ${mid + 1}`);
        low = mid + 1;
      } else {
        steps.push(`-> ${binArray[mid]} > ${binTarget}. Descartando mitad derecha. Nuevo high = ${mid - 1}`);
        high = mid - 1;
      }
    }

    if (!found) {
      steps.push(`-> El elemento ${binTarget} no existe en el arreglo.`);
    }

    setBinSteps(steps);
  };

  // Solver: Fibonacci Optimizado
  const runFibonacci = () => {
    if (fiboN <= 0) return;
    const series = [0, 1];
    for (let k = 2; k < fiboN; k++) {
      series.push(series[k - 1] + series[k - 2]);
    }
    setFiboResult({ series: series.slice(0, fiboN), nth: series[fiboN - 1] });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            Simulador Algorítmico & Visualizador Burbuja
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Visualiza paso a paso el algoritmo de ordenamiento por burbuja y prueba los acertijos clásicos de lógica.
          </p>
        </div>

        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab('burbuja')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'burbuja' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Burbuja (Bubble Sort)
          </button>
          <button
            onClick={() => setActiveTab('fizzbuzz')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'fizzbuzz' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            FizzBuzz
          </button>
          <button
            onClick={() => setActiveTab('binarySearch')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'binarySearch' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Búsqueda Binaria
          </button>
          <button
            onClick={() => setActiveTab('fibonacci')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'fibonacci' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Fibonacci
          </button>
        </div>
      </div>

      {activeTab === 'burbuja' && (
        <div className="space-y-5">
          {/* Controles de reproducción */}
          <div className="flex flex-wrap items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={nextBubbleStep}
                disabled={isFinished || isPlaying}
                className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5"
              >
                <FastForward className="w-3.5 h-3.5" /> Paso a Paso
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={isFinished}
                className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 border border-slate-700"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pausar' : 'Auto Play'}
              </button>

              <button
                onClick={resetBubbleSort}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 border border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
              </button>
            </div>

            <div className="text-xs font-mono text-cyan-300 bg-cyan-950/60 px-3 py-1 rounded border border-cyan-800/60">
              {stepMessage}
            </div>
          </div>

          {/* Gráfico de barras interactivo */}
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 min-h-[220px] flex items-end justify-center gap-3">
            {array.map((val, idx) => {
              const isComparing = activeCompare && (activeCompare[0] === idx || activeCompare[1] === idx);
              const isSorted = sortedIndices.includes(idx);

              let barBg = 'bg-slate-800 border-slate-700 text-slate-300';
              if (isSorted) barBg = 'bg-emerald-600 border-emerald-400 text-white shadow-emerald-900/50';
              else if (isComparing) barBg = 'bg-amber-500 border-amber-300 text-slate-950 font-bold scale-105';

              return (
                <div key={idx} className="flex flex-col items-center gap-2 transition-all duration-300">
                  <div
                    style={{ height: `${val * 1.8 + 20}px` }}
                    className={`w-10 rounded-t-lg border flex items-center justify-center font-mono text-xs shadow-lg transition-all ${barBg}`}
                  >
                    {val}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">[{idx}]</span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-[11px] text-slate-400 px-1">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Elementos en comparación active
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Elementos ya ordenados definitivamente
            </span>
          </div>
        </div>
      )}

      {activeTab === 'fizzbuzz' && (
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-400">Generar FizzBuzz hasta N:</label>
            <input
              type="number"
              value={fizzLimit}
              onChange={(e) => setFizzLimit(parseInt(e.target.value) || 1)}
              className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white w-20"
            />
            <button
              onClick={runFizzBuzz}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 rounded text-xs font-medium"
            >
              Generar
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 max-h-56 overflow-y-auto">
            {fizzOutput.map((item, idx) => (
              <div
                key={idx}
                className={`p-2 rounded border text-center font-mono text-xs ${
                  item.includes('FizzBuzz') ? 'bg-amber-950 border-amber-700 text-amber-300 font-bold' :
                  item.includes('Fizz') ? 'bg-blue-950 border-blue-700 text-blue-300' :
                  item.includes('Buzz') ? 'bg-emerald-950 border-emerald-700 text-emerald-300' :
                  'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'binarySearch' && (
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-400">Buscar en Array Ordenado:</label>
            <input
              type="number"
              value={binTarget}
              onChange={(e) => setBinTarget(parseInt(e.target.value) || 0)}
              className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white w-24"
            />
            <button
              onClick={runBinarySearch}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 rounded text-xs font-medium"
            >
              Ejecutar Búsqueda Binaria O(log n)
            </button>
          </div>

          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-cyan-300 space-y-1">
            {binSteps.map((s, idx) => (
              <div key={idx}>{s}</div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'fibonacci' && (
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-400">Cantidad de Términos (N):</label>
            <input
              type="number"
              value={fiboN}
              onChange={(e) => setFiboN(parseInt(e.target.value) || 1)}
              className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white w-20"
            />
            <button
              onClick={runFibonacci}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 rounded text-xs font-medium"
            >
              Calcular Serie
            </button>
          </div>

          {fiboResult && (
            <div className="space-y-2">
              <div className="text-xs text-slate-300">
                Serie de Fibonacci (Primeros {fiboN} términos):
              </div>
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-emerald-300 break-words">
                [{fiboResult.series.join(', ')}]
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
