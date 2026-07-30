import React, { useState } from 'react';
import { Contact } from '../../types';
import { Plus, Search, Trash2, UserCheck, Database, KeyRound, Layers, AlertCircle } from 'lucide-react';

export const Option1Simulator: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', nombre: 'Carlos Mendoza', telefono: '555-0192', email: 'carlos@ejemplo.com', categoria: 'Amigo' },
    { id: '2', nombre: 'Ana Gómez', telefono: '555-0144', email: 'ana@ejemplo.com', categoria: 'Trabajo' },
    { id: '3', nombre: 'Beatriz Silva', telefono: '555-0188', email: 'beatriz@ejemplo.com', categoria: 'Familia' },
  ]);

  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [categoria, setCategoria] = useState<Contact['categoria']>('Amigo');

  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState<{ found: boolean; contact?: Contact; steps: string[] } | null>(null);

  const [activeTab, setActiveTab] = useState<'manager' | 'memory'>('manager');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !telefono.trim()) return;

    const newContact: Contact = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      email: email.trim() || 'sin-email@dominio.com',
      categoria,
    };

    setContacts([...contacts, newContact]);
    setNombre('');
    setTelefono('');
    setEmail('');
  };

  const handleDelete = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  const handleSearchHashMap = () => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      setSearchResult(null);
      return;
    }

    const steps: string[] = [];
    steps.push(`1. Calculando función Hash para la clave: "${term}"`);
    
    const foundContact = contacts.find((c) => c.nombre.toLowerCase().includes(term));
    
    if (foundContact) {
      steps.push(`2. Clave encontrada en HashMap en O(1) tiempo constante.`);
      steps.push(`3. Obteniendo objeto Contacto asociado en ArrayList.`);
      setSearchResult({ found: true, contact: foundContact, steps });
    } else {
      steps.push(`2. La clave no existe en la tabla Hash.`);
      steps.push(`3. Búsqueda finalizada sin coincidencias.`);
      setSearchResult({ found: false, steps });
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            Simulador: Gestor de Contactos (ArrayList + HashMap)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Prueba cómo se almacenan secuencialmente en ArrayList y cómo HashMap acelera la búsqueda por Clave.
          </p>
        </div>

        <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
          <button
            onClick={() => setActiveTab('manager')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'manager'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Gestión Interactiva
          </button>
          <button
            onClick={() => setActiveTab('memory')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'memory'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Inspección de Memoria
          </button>
        </div>
      </div>

      {activeTab === 'manager' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Formulario Agregar */}
          <div className="lg:col-span-5 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <h4 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Agregar Nuevo Contacto (ArrayList.add)
            </h4>
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nombre (Clave en HashMap)</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Sofia Ramos"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Teléfono</label>
                  <input
                    type="text"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej. 555-9012"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Categoría</label>
                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Amigo">Amigo</option>
                    <option value="Trabajo">Trabajo</option>
                    <option value="Familia">Familia</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sofia@ejemplo.com"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 mt-2"
              >
                <Plus className="w-4 h-4" /> Insertar en ArrayList y HashMap
              </button>
            </form>

            {/* Búsqueda HashMap */}
            <div className="mt-5 pt-4 border-t border-slate-800">
              <h4 className="text-sm font-semibold text-blue-400 mb-2 flex items-center gap-2">
                <Search className="w-4 h-4" /> Búsqueda por HashMap.get(clave)
              </h4>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Escribe un nombre..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={handleSearchHashMap}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                >
                  Buscar O(1)
                </button>
              </div>

              {searchResult && (
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 text-xs mt-2">
                  <div className="font-mono text-slate-300 text-[11px] space-y-1 mb-2">
                    {searchResult.steps.map((step, idx) => (
                      <div key={idx} className="text-slate-400">{step}</div>
                    ))}
                  </div>

                  {searchResult.found && searchResult.contact ? (
                    <div className="bg-emerald-950/40 border border-emerald-800/60 p-2.5 rounded text-emerald-200">
                      <div className="font-semibold">{searchResult.contact.nombre}</div>
                      <div>Teléfono: {searchResult.contact.telefono}</div>
                      <div>Email: {searchResult.contact.email}</div>
                    </div>
                  ) : (
                    <div className="text-amber-400 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> No se encontró contacto con ese nombre.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Listado ArrayList */}
          <div className="lg:col-span-7 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  Lista Dinámica (ArrayList&lt;Contacto&gt;) - Total: {contacts.length}
                </h4>
                <span className="text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  Indexación 0 a {contacts.length > 0 ? contacts.length - 1 : 0}
                </span>
              </div>

              {contacts.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-xs border border-dashed border-slate-800 rounded-lg">
                  La lista está vacía. Agrega un contacto arriba.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {contacts.map((contact, index) => (
                    <div
                      key={contact.id}
                      className="bg-slate-900 hover:bg-slate-850 p-3 rounded-lg border border-slate-800 flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-emerald-400 shrink-0">
                          [{index}]
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white flex items-center gap-2">
                            {contact.nombre}
                            <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                              {contact.categoria}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-3 mt-0.5">
                            <span>📞 {contact.telefono}</span>
                            <span>✉️ {contact.email}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="text-slate-500 hover:text-rose-400 p-1.5 rounded transition-colors"
                        title="Eliminar contacto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Recorrido con For-Each: <code>for (Contacto c : lista)</code></span>
              <span className="text-emerald-400 font-mono">ArrayList.size() = {contacts.length}</span>
            </div>
          </div>
        </div>
      ) : (
        /* Vista de Memoria */
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ArrayList Heap */}
            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4" /> Memoria Heap: ArrayList&lt;Contacto&gt;
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                Los elementos se ordenan por posición de índice contiguo en memoria.
              </p>
              <div className="space-y-2">
                {contacts.map((c, idx) => (
                  <div key={c.id} className="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-xs flex justify-between items-center">
                    <span className="text-emerald-400">Index [{idx}]</span>
                    <span className="text-white">{c.nombre}</span>
                    <span className="text-slate-500 text-[10px]">0xADDR_{idx + 10}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* HashMap Buckets */}
            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <KeyRound className="w-4 h-4" /> Memoria Heap: HashMap&lt;String, Contacto&gt;
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                Mapeo directo Clave (Nombre) -&gt; Valor (Objeto Contacto) mediante tabla Hash.
              </p>
              <div className="space-y-2">
                {contacts.map((c, idx) => (
                  <div key={c.id} className="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-xs flex justify-between items-center">
                    <span className="text-blue-400">Key: "{c.nombre}"</span>
                    <span className="text-slate-400">&rarr;</span>
                    <span className="text-emerald-300">Val: Contacto({c.telefono})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
