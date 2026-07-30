import React, { useState } from 'react';
import { Dumbbell, Play, RefreshCw, Calculator, Hash, Dices, Grid } from 'lucide-react';

export const Option7Simulator: React.FC = () => {
  const [activeExercise, setActiveExercise] = useState<16 | 17 | 18 | 19 | 20>(16);

  // Ejer 16: Rombo
  const [romboN, setRomboN] = useState<number>(5);

  // Ejer 17: MCD Euclides
  const [mcdA, setMcdA] = useState<number>(48);
  const [mcdB, setMcdB] = useState<number>(18);
  const [mcdSteps, setMcdSteps] = useState<string[]>([]);
  const [mcdResult, setMcdResult] = useState<number | null>(null);

  // Ejer 18: Invertir Número sin String
  const [numToInvert, setNumToInvert] = useState<number>(98765);
  const [invertSteps, setInvertSteps] = useState<string[]>([]);
  const [invertResult, setInvertResult] = useState<number | null>(null);

  // Ejer 19: Dado hasta sacar 6
  const [diceRolls, setDiceRolls] = useState<number[]>([]);
  const [diceAttempts, setDiceAttempts] = useState<number>(0);

  // Ejer 20: Matriz 3x3
  const [matrix, setMatrix] = useState<number[][]>([
    [5, 2, 8],
    [1, 9, 4],
    [7, 3, 6]
  ]);

  // Solver 16: Generar Rombo
  const generateRomboString = (n: number): string => {
    let lines: string[] = [];
    // Parte superior
    for (let i = 1; i <= n; i++) {
      let line = '';
      for (let j = i; j < n; j++) line += ' ';
      for (let j = 1; j <= 2 * i - 1; j++) line += '*';
      lines.push(line);
    }
    // Parte inferior
    for (let i = n - 1; i >= 1; i--) {
      let line = '';
      for (let j = n; j > i; j--) line += ' ';
      for (let j = 1; j <= 2 * i - 1; j++) line += '*';
      lines.push(line);
    }
    return lines.join('\n');
  };

  // Solver 17: MCD Euclides
  const runMcdEuclides = () => {
    let a = Math.abs(mcdA);
    let b = Math.abs(mcdB);
    const steps: string[] = [];

    steps.push(`MCD(${a}, ${b}): Algoritmo de Euclides`);

    while (b !== 0) {
      const q = Math.floor(a / b);
      const r = a % b;
      steps.push(`-> ${a} = ${b} × ${q} + ${r} (Residuo = ${r})`);
      a = b;
      b = r;
    }

    steps.push(`-> Residuo llegó a 0. MCD final = ${a}`);
    setMcdSteps(steps);
    setMcdResult(a);
  };

  // Solver 18: Invertir número sin String
  const runInvertNumber = () => {
    let num = Math.abs(numToInvert);
    let invertido = 0;
    const steps: string[] = [];

    steps.push(`Invertir entero ${num} sin usar String:`);

    while (num !== 0) {
      const digito = num % 10;
      const prevInvertido = invertido;
      invertido = invertido * 10 + digito;
      num = Math.floor(num / 10);
      steps.push(`-> Dígito extraído: ${digito} | Invertido anterior (${prevInvertido}) * 10 + ${digito} = ${invertido} | Restante: ${num}`);
    }

    setInvertSteps(steps);
    setInvertResult(invertido);
  };

  // Solver 19: Simular Dado
  const runDiceSimulation = () => {
    const rolls: number[] = [];
    let count = 0;
    let val = 0;

    do {
      val = Math.floor(Math.random() * 6) + 1;
      rolls.push(val);
      count++;
    } while (val !== 6);

    setDiceRolls(rolls);
    setDiceAttempts(count);
  };

  // Solver 20: Actualizar celda de matriz 3x3
  const handleMatrixCellChange = (r: number, c: number, val: string) => {
    const num = parseInt(val) || 0;
    const newM = matrix.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? num : cell))
    );
    setMatrix(newM);
  };

  const calculateTraza = (): number => {
    return matrix[0][0] + matrix[1][1] + matrix[2][2];
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-amber-400" />
            Resolución Interactiva de Retos 16 al 20 (Opción 7)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Pon a prueba tu comprensión ejecutando los 5 ejercicios prácticos adicionales con parámetros dinámicos.
          </p>
        </div>

        {/* Ejercicio Selector Buttons */}
        <div className="flex flex-wrap bg-slate-950 p-1 rounded-lg border border-slate-800 gap-1">
          <button
            onClick={() => setActiveExercise(16)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded transition-all ${
              activeExercise === 16 ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ejer 16: Rombo
          </button>
          <button
            onClick={() => setActiveExercise(17)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded transition-all ${
              activeExercise === 17 ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ejer 17: MCD
          </button>
          <button
            onClick={() => setActiveExercise(18)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded transition-all ${
              activeExercise === 18 ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ejer 18: Invertir
          </button>
          <button
            onClick={() => setActiveExercise(19)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded transition-all ${
              activeExercise === 19 ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ejer 19: Dado
          </button>
          <button
            onClick={() => setActiveExercise(20)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded transition-all ${
              activeExercise === 20 ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ejer 20: Matriz 3x3
          </button>
        </div>
      </div>

      {/* EJERCICIO 16: ROMBO */}
      {activeExercise === 16 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Ejercicio 16: Rombo de Asteriscos</h4>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tamaño del Rombo (N = {romboN})</label>
              <input
                type="range"
                min="2"
                max="12"
                value={romboN}
                onChange={(e) => setRomboN(parseInt(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
            <p className="text-[11px] text-slate-400">
              Usa dos bucles anidados principales: uno para la mitad superior y otro para la mitad inferior.
            </p>
          </div>

          <div className="md:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
            <pre className="font-mono text-xs text-amber-300 leading-none bg-slate-900 p-4 rounded-lg border border-slate-800 overflow-x-auto text-center">
              {generateRomboString(romboN)}
            </pre>
          </div>
        </div>
      )}

      {/* EJERCICIO 17: MCD EUCLIDES */}
      {activeExercise === 17 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Ejercicio 17: MCD Euclides</h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Número A</label>
                <input
                  type="number"
                  value={mcdA}
                  onChange={(e) => setMcdA(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Número B</label>
                <input
                  type="number"
                  value={mcdB}
                  onChange={(e) => setMcdB(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                />
              </div>
            </div>
            <button
              onClick={runMcdEuclides}
              className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 rounded text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Calculator className="w-4 h-4" /> Calcular MCD
            </button>
          </div>

          <div className="md:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h5 className="text-xs font-bold text-slate-300 mb-2">Trazabilidad Algorítmica</h5>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 space-y-1">
              {mcdSteps.length > 0 ? (
                mcdSteps.map((s, idx) => <div key={idx}>{s}</div>)
              ) : (
                <div className="text-slate-500">Haz clic en 'Calcular MCD' para ver los pasos.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* EJERCICIO 18: INVERTIR NUMERO */}
      {activeExercise === 18 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Ejercicio 18: Invertir Número sin String</h4>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Entero Original</label>
              <input
                type="number"
                value={numToInvert}
                onChange={(e) => setNumToInvert(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <button
              onClick={runInvertNumber}
              className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 rounded text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Hash className="w-4 h-4" /> Invertir con % 10 y / 10
            </button>
          </div>

          <div className="md:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h5 className="text-xs font-bold text-slate-300 mb-2">Paso a Paso Matemático</h5>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 space-y-1 max-h-48 overflow-y-auto">
              {invertSteps.length > 0 ? (
                invertSteps.map((s, idx) => <div key={idx}>{s}</div>)
              ) : (
                <div className="text-slate-500">Haz clic en 'Invertir' para ver el desglose.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* EJERCICIO 19: SIMULADOR DADO */}
      {activeExercise === 19 && (
        <div className="bg-slate-950/70 p-5 rounded-xl border border-slate-800 space-y-4 max-w-xl mx-auto text-center">
          <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center justify-center gap-2">
            <Dices className="w-5 h-5" /> Ejercicio 19: Lanzar Dado hasta que salga 6
          </h4>
          <p className="text-xs text-slate-400">
            Utiliza un bucle <code>do-while</code> para generar números aleatorios del 1 al 6 hasta obtener un 6.
          </p>

          <button
            onClick={runDiceSimulation}
            className="bg-amber-600 hover:bg-amber-500 text-white font-medium px-4 py-2 rounded-lg text-xs transition-colors inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" /> Simular Bucle de Lanzamiento
          </button>

          {diceRolls.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="text-xs text-emerald-400 font-semibold">
                ¡Salió el 6 en el intento #{diceAttempts}!
              </div>

              <div className="flex flex-wrap justify-center gap-2 max-h-40 overflow-y-auto p-2 bg-slate-900 rounded-lg border border-slate-800">
                {diceRolls.map((r, idx) => (
                  <div
                    key={idx}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center font-bold text-xs ${
                      r === 6 ? 'bg-emerald-600 border-emerald-400 text-white scale-110 shadow-lg shadow-emerald-900/50' : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    {r}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* EJERCICIO 20: MATRIZ 3X3 Y TRAZA */}
      {activeExercise === 20 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-6 bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Grid className="w-4 h-4" /> Ejercicio 20: Matriz 3x3 Interactiva
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Edita los valores numéricos de las celdas. La traza es la suma de los valores de la diagonal principal (m[0][0] + m[1][1] + m[2][2]).
            </p>

            <div className="grid grid-cols-3 gap-2 max-w-[240px] mx-auto">
              {matrix.map((row, r) =>
                row.map((cell, c) => {
                  const isDiagonal = r === c;
                  return (
                    <input
                      key={`${r}-${c}`}
                      type="number"
                      value={cell}
                      onChange={(e) => handleMatrixCellChange(r, c, e.target.value)}
                      className={`w-16 h-12 text-center font-mono font-bold text-sm rounded border focus:outline-none ${
                        isDiagonal
                          ? 'bg-amber-950/80 border-amber-500 text-amber-300 shadow-amber-900/40 shadow-sm'
                          : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}
                    />
                  );
                })
              )}
            </div>
          </div>

          <div className="md:col-span-6 bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-400 block mb-1">Cálculo de la Traza Principal</span>
            <div className="font-mono text-xs text-slate-300 mb-2">
              {matrix[0][0]} + {matrix[1][1]} + {matrix[2][2]} =
            </div>
            <div className="text-3xl font-bold font-mono text-amber-400 bg-amber-950/50 border border-amber-800 px-6 py-2 rounded-xl">
              {calculateTraza()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
