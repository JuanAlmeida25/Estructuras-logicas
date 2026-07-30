import React, { useState } from 'react';
import { FileText, AlertCircle, Save, FolderOpen, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';
import { VirtualFile } from '../../types';

export const Option6Simulator: React.FC = () => {
  const [precio1Input, setPrecio1Input] = useState('45.50');
  const [precio2Input, setPrecio2Input] = useState('12.00');

  const [simulatedException, setSimulatedException] = useState<string | null>(null);
  const [ticketContent, setTicketContent] = useState<string | null>(null);

  const [savedFiles, setSavedFiles] = useState<VirtualFile[]>([
    {
      filename: 'ticket_001.txt',
      content: `================================
   TICKET DE COMPRA VIRTUAL   
Fecha: 2026-07-29 10:30
Producto 1: $15.00
Producto 2: $25.00
--------------------------------
TOTAL COMPRA: $40.00
================================`,
      createdAt: '10:30 AM'
    }
  ]);

  const [selectedFileContent, setSelectedFileContent] = useState<string | null>(null);

  const handleProcesarCompra = () => {
    setSimulatedException(null);
    setTicketContent(null);

    try {
      // Intento de conversión a números decimales
      const p1 = parseFloat(precio1Input);
      const p2 = parseFloat(precio2Input);

      if (isNaN(p1) || isNaN(p2)) {
        throw new Error('NumberFormatException: La entrada ingresada no es un número decimal válido.');
      }

      if (p1 < 0 || p2 < 0) {
        throw new Error('IllegalArgumentException: Los precios no pueden ser montos negativos.');
      }

      const total = p1 + p2;
      const formattedTicket = `================================
   TICKET DE COMPRA VIRTUAL   
Fecha: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}
Producto 1: $${p1.toFixed(2)}
Producto 2: $${p2.toFixed(2)}
--------------------------------
TOTAL COMPRA: $${total.toFixed(2)}
================================`;

      setTicketContent(formattedTicket);

      // Guardar en sistema de archivo virtual .txt
      const newFile: VirtualFile = {
        filename: `ticket_${Date.now().toString().slice(-4)}.txt`,
        content: formattedTicket,
        createdAt: new Date().toLocaleTimeString()
      };

      setSavedFiles([newFile, ...savedFiles]);

    } catch (err: any) {
      setSimulatedException(`[Bloque Catch Ejecutado]: ${err.message}`);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-rose-400" />
            Simulador de Caja Registradora, Excepciones (Try-Catch) y Archivos .txt
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Simula la captura de excepciones con entradas no válidas y la persistencia de tickets de compra en archivos de texto.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Entradas e Inyección de Excepción */}
        <div className="lg:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-4">
          <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Probar Bloque Try-Catch
          </h4>

          <div className="space-y-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Precio Producto 1 ($)</label>
              <input
                type="text"
                value={precio1Input}
                onChange={(e) => setPrecio1Input(e.target.value)}
                placeholder="45.50 o escribe letras..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Precio Producto 2 ($)</label>
              <input
                type="text"
                value={precio2Input}
                onChange={(e) => setPrecio2Input(e.target.value)}
                placeholder="12.00 o escribe letras..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            {/* Inyectores rápidos de error para probar catch */}
            <div className="pt-1">
              <span className="text-[11px] text-slate-400 block mb-1">Probar inyección de error:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { setPrecio1Input('cuarenta'); setPrecio2Input('12.50'); }}
                  className="bg-slate-800 hover:bg-slate-700 text-rose-300 text-[10px] px-2 py-1 rounded border border-rose-900/50"
                >
                  Inyectar Texto
                </button>
                <button
                  type="button"
                  onClick={() => { setPrecio1Input('-50.00'); setPrecio2Input('10.00'); }}
                  className="bg-slate-800 hover:bg-slate-700 text-amber-300 text-[10px] px-2 py-1 rounded border border-amber-900/50"
                >
                  Inyectar Negativo
                </button>
                <button
                  type="button"
                  onClick={() => { setPrecio1Input('45.50'); setPrecio2Input('12.00'); }}
                  className="bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] px-2 py-1 rounded border border-emerald-900/50"
                >
                  Valores Válidos
                </button>
              </div>
            </div>

            <button
              onClick={handleProcesarCompra}
              className="w-full bg-rose-600 hover:bg-rose-500 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 mt-2"
            >
              <Save className="w-4 h-4" /> Procesar Compra y Generar .txt
            </button>
          </div>

          {/* Banner de Excepción Capturada */}
          {simulatedException && (
            <div className="p-3 bg-rose-950/80 border border-rose-800 rounded-lg text-xs text-rose-200 space-y-1">
              <div className="font-semibold flex items-center gap-1.5 text-rose-400">
                <AlertCircle className="w-4 h-4" /> ¡Excepción Capturada! (Catch Block)
              </div>
              <div className="font-mono text-[11px] text-rose-300">{simulatedException}</div>
              <p className="text-[10px] text-slate-400 pt-1">
                Gracias al bloque try-catch, la aplicación NO colapsó y puede continuar funcionando normalmente.
              </p>
            </div>
          )}

          {ticketContent && (
            <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-lg text-xs text-emerald-200">
              <div className="font-semibold flex items-center gap-1.5 text-emerald-400 mb-1">
                <CheckCircle2 className="w-4 h-4" /> ¡Ticket Creado y Almacenado!
              </div>
              <p className="text-[10px] text-slate-300">
                Se ha escrito el registro en el sistema de archivos virtual. Se adjuntó con FileWriter en modo append.
              </p>
            </div>
          )}
        </div>

        {/* Explorador de Archivos .txt Virtual */}
        <div className="lg:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-amber-400" /> Explorador de Archivos (.txt Guardados)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Lista de archivos */}
              <div className="space-y-2 max-h-[280px] overflow-y-auto">
                {savedFiles.map((f, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedFileContent(f.content)}
                    className="w-full text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 transition-all flex items-center justify-between text-xs"
                  >
                    <span className="font-mono text-amber-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" /> {f.filename}
                    </span>
                    <span className="text-[10px] text-slate-500">{f.createdAt}</span>
                  </button>
                ))}
              </div>

              {/* Visor de Contenido .txt */}
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-300 whitespace-pre overflow-x-auto">
                {selectedFileContent || ticketContent || savedFiles[0]?.content || 'Selecciona un archivo .txt para leer su contenido.'}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            Sintaxis Java: <code>try (PrintWriter pw = new PrintWriter(new FileWriter("ticket.txt", true)))</code>
          </div>
        </div>
      </div>
    </div>
  );
};
