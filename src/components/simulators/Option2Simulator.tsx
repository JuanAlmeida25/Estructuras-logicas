import React, { useState } from 'react';
import { Code2, Play, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export const Option2Simulator: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<'esPrimo' | 'calcularPromedio' | 'esPalindromo'>('esPrimo');
  
  // Inputs
  const [inputNumero, setInputNumero] = useState<number>(29);
  const [inputNotas, setInputNotas] = useState<string>('8.5, 9.0, 7.5, 10.0, 9.5');
  const [inputTexto, setInputTexto] = useState<string>('Anilina');

  // Outputs
  const [executionResult, setExecutionResult] = useState<{
    output: string;
    steps: string[];
    execTime: string;
  } | null>(null);

  const runEsPrimo = (num: number) => {
    const steps: string[] = [];
    const startTime = performance.now();
    steps.push(`-> Método invocado: public static boolean esPrimo(${num})`);

    if (num <= 1) {
      steps.push(`-> Validación inicial: ${num} <= 1 -> retorna false`);
      const endTime = performance.now();
      return {
        output: `false (El número ${num} NO es primo)`,
        steps,
        execTime: (endTime - startTime).toFixed(3) + ' ms'
      };
    }

    const limite = Math.floor(Math.sqrt(num));
    steps.push(`-> Límite de verificación hasta √${num} ≈ ${limite}`);

    let esPrimoFlag = true;
    for (let i = 2; i <= limite; i++) {
      steps.push(`-> Iteración i = ${i}: ¿${num} % ${i} == 0?`);
      if (num % i === 0) {
        steps.push(`-> ${num} es divisible por ${i}. Retorna false inmediatamente.`);
        esPrimoFlag = false;
        break;
      }
    }

    if (esPrimoFlag) {
      steps.push(`-> Ningún divisor encontrado. Retorna true.`);
    }

    const endTime = performance.now();
    return {
      output: `${esPrimoFlag ? 'true' : 'false'} (El número ${num} ${esPrimoFlag ? 'SÍ' : 'NO'} es primo)`,
      steps,
      execTime: (endTime - startTime).toFixed(3) + ' ms'
    };
  };

  const runCalcularPromedio = (rawNotas: string) => {
    const steps: string[] = [];
    const startTime = performance.now();
    steps.push(`-> Método invocado: public static double calcularPromedio(double[] notas)`);

    const arrayNotas = rawNotas
      .split(',')
      .map((n) => parseFloat(n.trim()))
      .filter((n) => !isNaN(n));

    steps.push(`-> Array recibido con ${arrayNotas.length} elementos: [${arrayNotas.join(', ')}]`);

    if (arrayNotas.length === 0) {
      steps.push(`-> Array vacío. Retorna 0.0`);
      return { output: '0.0', steps, execTime: '0.001 ms' };
    }

    let suma = 0;
    arrayNotas.forEach((nota, idx) => {
      suma += nota;
      steps.push(`-> Iteración [${idx}]: nota = ${nota}, suma parcial = ${suma.toFixed(2)}`);
    });

    const promedio = suma / arrayNotas.length;
    steps.push(`-> Promedio final = ${suma.toFixed(2)} / ${arrayNotas.length} = ${promedio.toFixed(2)}`);

    const endTime = performance.now();
    return {
      output: `${promedio.toFixed(2)}`,
      steps,
      execTime: (endTime - startTime).toFixed(3) + ' ms'
    };
  };

  const runEsPalindromo = (texto: string) => {
    const steps: string[] = [];
    const startTime = performance.now();
    steps.push(`-> Método invocado: public static boolean esPalindromo("${texto}")`);

    const limpio = texto.toLowerCase().replace(/[^a-z0-9]/g, '');
    steps.push(`-> Texto sanitizado: "${limpio}"`);

    const invertido = limpio.split('').reverse().join('');
    steps.push(`-> Texto invertido: "${invertido}"`);

    const esIgual = limpio === invertido;
    steps.push(`-> Comparación: "${limpio}" === "${invertido}" -> ${esIgual}`);

    const endTime = performance.now();
    return {
      output: `${esIgual ? 'true' : 'false'} (La palabra "${texto}" ${esIgual ? 'SÍ' : 'NO'} es un palíndromo)`,
      steps,
      execTime: (endTime - startTime).toFixed(3) + ' ms'
    };
  };

  const handleExecute = () => {
    if (selectedMethod === 'esPrimo') {
      setExecutionResult(runEsPrimo(inputNumero));
    } else if (selectedMethod === 'calcularPromedio') {
      setExecutionResult(runCalcularPromedio(inputNotas));
    } else if (selectedMethod === 'esPalindromo') {
      setExecutionResult(runEsPalindromo(inputTexto));
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="mb-5 pb-3 border-b border-slate-800 flex flex-wrap justify-between items-center gap-3">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-400" />
            Estudio de Refactorización y Modularización
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Compara código repetitivo vs. métodos modulares reutilizables en Java y pruébalos en tiempo real.
          </p>
        </div>

        {/* Seleccionar método a probar */}
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => { setSelectedMethod('esPrimo'); setExecutionResult(null); }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              selectedMethod === 'esPrimo' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            esPrimo(n)
          </button>
          <button
            onClick={() => { setSelectedMethod('calcularPromedio'); setExecutionResult(null); }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              selectedMethod === 'calcularPromedio' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            calcularPromedio()
          </button>
          <button
            onClick={() => { setSelectedMethod('esPalindromo'); setExecutionResult(null); }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              selectedMethod === 'esPalindromo' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            esPalindromo()
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Lado izquierdo: Controles y Ejecución */}
        <div className="lg:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
          <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Play className="w-4 h-4" /> Parámetros de Entrada para {selectedMethod}()
          </h4>

          {selectedMethod === 'esPrimo' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Número Entero a Evaluar</label>
                <input
                  type="number"
                  value={inputNumero}
                  onChange={(e) => setInputNumero(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          {selectedMethod === 'calcularPromedio' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Calificaciones (Separadas por coma)</label>
                <input
                  type="text"
                  value={inputNotas}
                  onChange={(e) => setInputNotas(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          {selectedMethod === 'esPalindromo' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Palabra o Frase a Evaluar</label>
                <input
                  type="text"
                  value={inputTexto}
                  onChange={(e) => setInputTexto(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          <button
            onClick={handleExecute}
            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" /> Ejecutar Método Modular
          </button>

          {/* Resultado de Ejecución */}
          {executionResult && (
            <div className="mt-4 pt-4 border-t border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Resultado Obtenido:
                </span>
                <span className="font-mono text-[10px] text-slate-500">{executionResult.execTime}</span>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 font-mono text-xs text-indigo-300 font-bold mb-3">
                {executionResult.output}
              </div>

              <div className="text-[11px] text-slate-400 mb-1">Trazado paso a paso de pila de llamadas:</div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 font-mono text-[11px] text-slate-400 space-y-1 max-h-48 overflow-y-auto">
                {executionResult.steps.map((step, idx) => (
                  <div key={idx}>{step}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Lado derecho: Comparativa de Código */}
        <div className="lg:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> Comparación: Antes vs. Después de Refactorizar
            </h4>

            <div className="space-y-4">
              {/* Monolítico */}
              <div className="bg-slate-900 p-3 rounded-lg border border-rose-900/40">
                <div className="text-xs font-semibold text-rose-400 mb-1 flex items-center gap-1.5">
                  ❌ Código Monolítico y Repetitivo (Innecesario)
                </div>
                <pre className="font-mono text-[11px] text-slate-400 overflow-x-auto p-2 bg-slate-950 rounded">
{`// Todo amontonado en el método main()
public static void main(String[] args) {
    int n = 17;
    boolean esPrimo = true;
    for(int i=2; i<=Math.sqrt(n); i++) {
        if(n % i == 0) esPrimo = false;
    }
    // Si queremos probar otro número hay que duplicar todo el bucle...
}`}
                </pre>
              </div>

              {/* Modular */}
              <div className="bg-slate-900 p-3 rounded-lg border border-emerald-900/40">
                <div className="text-xs font-semibold text-emerald-400 mb-1 flex items-center gap-1.5">
                  ✅ Código Modularizado con Método (Limpio y Reutilizable)
                </div>
                <pre className="font-mono text-[11px] text-slate-300 overflow-x-auto p-2 bg-slate-950 rounded">
{selectedMethod === 'esPrimo' && `public static boolean esPrimo(int numero) {
    if (numero <= 1) return false;
    for (int i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i == 0) return false;
    }
    return true;
}`}
{selectedMethod === 'calcularPromedio' && `public static double calcularPromedio(double[] notas) {
    if (notas.length == 0) return 0.0;
    double suma = 0;
    for (double nota : notas) suma += nota;
    return suma / notas.length;
}`}
{selectedMethod === 'esPalindromo' && `public static boolean esPalindromo(String texto) {
    String limpio = texto.toLowerCase().replaceAll("[^a-z0-9]", "");
    String invertido = new StringBuilder(limpio).reverse().toString();
    return limpio.equals(invertido);
}`}
                </pre>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Ventaja: Puedes invocar <code>{selectedMethod}()</code> miles de veces con diferentes valores sin duplicar bucles.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
