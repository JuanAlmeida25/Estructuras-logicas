import React, { useState, useEffect } from 'react';
import { X, StickyNote, Save, Check } from 'lucide-react';

interface NotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [notesText, setNotesText] = useState<string>('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('study_notes_app_key');
    if (saved) setNotesText(saved);
  }, []);

  const handleSaveNotes = () => {
    localStorage.setItem('study_notes_app_key', notesText);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col shadow-2xl p-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <StickyNote className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">Cuaderno de Notas Personal</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 flex-1 flex flex-col">
          <label className="block text-xs text-slate-400 mb-2">
            Anota tus dudas, apuntes de sintaxis o recordatorios sobre los 7 módulos (guardado local):
          </label>
          <textarea
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            placeholder="Ejemplo: Recordar que HashMap.put(k, v) sobrescribe el valor si la clave ya existía..."
            className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-sans"
          />
        </div>

        <button
          onClick={handleSaveNotes}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-indigo-600/20"
        >
          {savedSuccess ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4" />}
          {savedSuccess ? '¡Notas Guardadas!' : 'Guardar Notas en LocalStorage'}
        </button>
      </div>
    </div>
  );
};
