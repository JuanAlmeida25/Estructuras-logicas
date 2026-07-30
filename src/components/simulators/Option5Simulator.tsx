import React, { useState } from 'react';
import { Box, Plus, User, Search, Filter, Lock, Unlock, ShieldAlert } from 'lucide-react';
import { PersonaObj } from '../../types';

export const Option5Simulator: React.FC = () => {
  const [personas, setPersonas] = useState<PersonaObj[]>([
    { id: '1', nombre: 'Laura Martinez', edad: 28, email: 'laura@email.com' },
    { id: '2', nombre: 'Marcos Fernandez', edad: 16, email: 'marcos@email.com' },
    { id: '3', nombre: 'Sofia Castro', edad: 22, email: 'sofia@email.com' },
  ]);

  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [email, setEmail] = useState('');

  const [filterMode, setFilterMode] = useState<'todos' | 'mayores' | 'menores'>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editEdadInput, setEditEdadInput] = useState('');
  const [encapsulationError, setEncapsulationError] = useState<string | null>(null);

  const handleCreatePersona = (e: React.FormEvent) => {
    e.preventDefault();
    const ed = parseInt(edad);
    if (!nombre.trim() || isNaN(ed) || !email.trim()) return;

    if (ed < 0) {
      setEncapsulationError('Setter rechazado: La edad no puede ser un número negativo.');
      return;
    }

    setEncapsulationError(null);
    const newPersona: PersonaObj = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      edad: ed,
      email: email.trim(),
    };

    setPersonas([...personas, newPersona]);
    setNombre('');
    setEdad('');
    setEmail('');
  };

  const handleUpdateEdadSetter = (id: string) => {
    const newAge = parseInt(editEdadInput);
    if (isNaN(newAge)) return;

    if (newAge < 0) {
      setEncapsulationError(`p.setEdad(${newAge}) RECHAZADO: Regla de validación en Setter de Clase Persona activada!`);
      return;
    }

    setEncapsulationError(null);
    setPersonas(personas.map((p) => (p.id === id ? { ...p, edad: newAge } : p)));
    setEditingId(null);
    setEditEdadInput('');
  };

  const filteredPersonas = personas.filter((p) => {
    const matchesSearch = p.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || p.email.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filterMode === 'mayores') return p.edad >= 18;
    if (filterMode === 'menores') return p.edad < 18;
    return true;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <Box className="w-5 h-5 text-purple-400" />
            Simulador de POO: Inspección de Clase Persona y ArrayList&lt;Persona&gt;
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Crea instancias con <code>new Persona()</code>, interactúa con métodos Getters/Setters y aplica bucles de filtrado.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-lg border border-slate-800">
          <button
            onClick={() => setFilterMode('todos')}
            className={`px-3 py-1 text-xs rounded font-medium transition-all ${
              filterMode === 'todos' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Todos ({personas.length})
          </button>
          <button
            onClick={() => setFilterMode('mayores')}
            className={`px-3 py-1 text-xs rounded font-medium transition-all ${
              filterMode === 'mayores' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Mayores &ge; 18
          </button>
          <button
            onClick={() => setFilterMode('menores')}
            className={`px-3 py-1 text-xs rounded font-medium transition-all ${
              filterMode === 'menores' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Menores &lt; 18
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Formulario Instanciación */}
        <div className="lg:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
          <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Instanciar Objeto: new Persona(...)
          </h4>

          <form onSubmit={handleCreatePersona} className="space-y-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">p.setNombre(String)</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Valentina Ruiz"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">p.setEdad(int)</label>
                <input
                  type="number"
                  value={edad}
                  onChange={(e) => setEdad(e.target.value)}
                  placeholder="Ej. 25"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">p.setEmail(String)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="valentina@email.com"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Instanciar Persona
            </button>
          </form>

          {encapsulationError && (
            <div className="mt-3 p-2.5 bg-rose-950/70 border border-rose-800 rounded-lg text-xs text-rose-300 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>{encapsulationError}</div>
            </div>
          )}

          {/* Búsqueda */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <label className="block text-xs text-slate-400 mb-1">Filtrar por Búsqueda (Bucle for):</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre o email..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Inspección de Objetos en Heap */}
        <div className="lg:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center justify-between">
            <span>ArrayList&lt;Persona&gt; en Memoria ({filteredPersonas.length} objetos)</span>
            <span className="text-[10px] text-purple-400 font-mono">bucle: for(Persona p : lista)</span>
          </h4>

          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {filteredPersonas.map((p) => (
              <div key={p.id} className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-purple-400" />
                      {p.nombre}
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                        {p.edad >= 18 ? 'Mayor de edad' : 'Menor de edad'}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Getter p.getEmail(): <span className="text-slate-300">{p.email}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold font-mono text-purple-300 bg-purple-950/60 px-2 py-1 rounded border border-purple-800">
                      p.getEdad() = {p.edad}
                    </span>
                  </div>
                </div>

                {/* Probar Setter Encapsulado */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-400" /> Atributo <code>private int edad</code>
                  </span>

                  {editingId === p.id ? (
                    <div className="flex gap-1.5">
                      <input
                        type="number"
                        value={editEdadInput}
                        onChange={(e) => setEditEdadInput(e.target.value)}
                        placeholder="Nueva edad"
                        className="w-20 bg-slate-950 border border-slate-700 rounded px-2 py-0.5 text-xs text-white"
                      />
                      <button
                        onClick={() => handleUpdateEdadSetter(p.id)}
                        className="bg-purple-600 hover:bg-purple-500 text-white px-2 py-0.5 rounded text-[11px]"
                      >
                        setEdad()
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[11px]"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setEditingId(p.id); setEditEdadInput(p.edad.toString()); }}
                      className="text-purple-400 hover:text-purple-300 text-[11px] underline"
                    >
                      Probar Setter setEdad(...)
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
