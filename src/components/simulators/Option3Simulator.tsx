import React, { useState } from 'react';
import { LayoutGrid, GraduationCap, HelpCircle, Landmark, CheckSquare, Plus, Trash2, CheckCircle, RefreshCw, AlertTriangle } from 'lucide-react';
import { StudentGrade, QuizQuestion, BankTransaction, TaskItem } from '../../types';

export const Option3Simulator: React.FC = () => {
  const [activeApp, setActiveApp] = useState<'notas' | 'quiz' | 'cajero' | 'agenda'>('cajero');

  // App 1: Gestión de Notas State
  const [students, setStudents] = useState<StudentGrade[]>([
    { id: '1', name: 'Alexander Ruiz', grade: 9.5 },
    { id: '2', name: 'Maria Torres', grade: 4.8 },
    { id: '3', name: 'David Lopez', grade: 8.0 },
    { id: '4', name: 'Lucia Sanchez', grade: 6.2 },
  ]);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState('');

  // App 2: Quiz State
  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: '¿Qué método de ArrayList se utiliza para obtener el número total de elementos?',
      options: ['length()', 'count()', 'size()', 'total()'],
      correctAnswer: 2,
      explanation: 'En Java, ArrayList utiliza el método size(), a diferencia de los arrays primitivos que usan la propiedad .length.'
    },
    {
      id: 2,
      question: '¿Cuál es la complejidad temporal promedio de búsqueda en un HashMap por su clave?',
      options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
      correctAnswer: 1,
      explanation: 'HashMap logra un acceso casi instantáneo en tiempo constante O(1) mediante la función hash.'
    },
    {
      id: 3,
      question: '¿Qué palabra clave se usa en un método si no devuelve ningún valor de retorno?',
      options: ['static', 'void', 'null', 'empty'],
      correctAnswer: 1,
      explanation: 'void indica que el método ejecuta acciones pero no retorna un valor.'
    }
  ];
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // App 3: Cajero Automático State
  const [balance, setBalance] = useState<number>(1250.0);
  const [transactions, setTransactions] = useState<BankTransaction[]>([
    { id: '1', type: 'Deposito', amount: 500, date: '10:15 AM', balanceAfter: 1250.0 }
  ]);
  const [amountInput, setAmountInput] = useState('');
  const [cajeroMessage, setCajeroMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // App 4: Agenda Tareas State
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: '1', title: 'Estudiar métodos esPrimo y HashMap', priority: 'Alta', completed: true },
    { id: '2', title: 'Refactorizar ejercicio de ordenamiento', priority: 'Media', completed: false },
    { id: '3', title: 'Crear ticket de prueba en .txt', priority: 'Baja', completed: false },
  ]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState<TaskItem['priority']>('Alta');

  // Helper Handlers - Notas
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(newStudentGrade);
    if (!newStudentName.trim() || isNaN(g) || g < 0 || g > 10) return;
    setStudents([...students, { id: Date.now().toString(), name: newStudentName.trim(), grade: g }]);
    setNewStudentName('');
    setNewStudentGrade('');
  };

  const avgGrade = students.length > 0
    ? (students.reduce((acc, curr) => acc + curr.grade, 0) / students.length).toFixed(2)
    : '0.00';

  // Helper Handlers - Cajero
  const handleDeposit = () => {
    const val = parseFloat(amountInput);
    if (isNaN(val) || val <= 0) {
      setCajeroMessage({ text: 'Por favor ingresa un monto válido mayor a $0.', type: 'error' });
      return;
    }
    const newBal = balance + val;
    setBalance(newBal);
    setTransactions([
      { id: Date.now().toString(), type: 'Deposito', amount: val, date: new Date().toLocaleTimeString(), balanceAfter: newBal },
      ...transactions
    ]);
    setAmountInput('');
    setCajeroMessage({ text: `¡Depósito de $${val.toFixed(2)} realizado con éxito!`, type: 'success' });
  };

  const handleWithdraw = () => {
    const val = parseFloat(amountInput);
    if (isNaN(val) || val <= 0) {
      setCajeroMessage({ text: 'Por favor ingresa un monto válido mayor a $0.', type: 'error' });
      return;
    }
    if (val > balance) {
      setCajeroMessage({ text: 'Saldo insuficiente en cuenta para completar la operación.', type: 'error' });
      return;
    }
    const newBal = balance - val;
    setBalance(newBal);
    setTransactions([
      { id: Date.now().toString(), type: 'Retiro', amount: val, date: new Date().toLocaleTimeString(), balanceAfter: newBal },
      ...transactions
    ]);
    setAmountInput('');
    setCajeroMessage({ text: `¡Retiro de $${val.toFixed(2)} procesado correctamente!`, type: 'success' });
  };

  // Helper Handlers - Quiz
  const handleSelectAnswer = (index: number) => {
    if (showQuizResult) return;
    setSelectedOption(index);
    setShowQuizResult(true);
    if (index === quizQuestions[currentQuizIndex].correctAnswer) {
      setQuizScore(quizScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex + 1 < quizQuestions.length) {
      setCurrentQuizIndex(currentQuizIndex + 1);
      setSelectedOption(null);
      setShowQuizResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setShowQuizResult(false);
    setQuizCompleted(false);
  };

  // Helper Handlers - Agenda
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), title: taskTitle.trim(), priority: taskPriority, completed: false }]);
    setTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-white flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-amber-400" />
            Proyecto Integrador (4 Mini-Aplicaciones en Vivo)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Selecciona cualquiera de los 4 proyectos de la Opción 3 para probar la integración de bucles, condicionales y colecciones.
          </p>
        </div>

        {/* Switcher de Aplicación */}
        <div className="flex flex-wrap bg-slate-950 p-1 rounded-lg border border-slate-800 gap-1">
          <button
            onClick={() => setActiveApp('cajero')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
              activeApp === 'cajero' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Landmark className="w-3.5 h-3.5" /> Cajero
          </button>
          <button
            onClick={() => setActiveApp('notas')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
              activeApp === 'notas' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" /> Gestor Notas
          </button>
          <button
            onClick={() => setActiveApp('quiz')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
              activeApp === 'quiz' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" /> Trivia Quiz
          </button>
          <button
            onClick={() => setActiveApp('agenda')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
              activeApp === 'agenda' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" /> Agenda
          </button>
        </div>
      </div>

      {/* MINI APP 1: CAJERO AUTOMATICO */}
      {activeApp === 'cajero' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <div className="bg-slate-900 p-4 rounded-lg border border-amber-900/40 text-center mb-4">
              <span className="text-xs text-slate-400 block mb-1">Saldo Disponible</span>
              <span className="text-2xl font-bold font-mono text-amber-400">${balance.toFixed(2)}</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Monto de Operación ($)</label>
                <input
                  type="number"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Ej. 100.00"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleDeposit}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 rounded-lg text-xs transition-colors"
                >
                  Depositar
                </button>
                <button
                  onClick={handleWithdraw}
                  className="bg-rose-600 hover:bg-rose-500 text-white font-medium py-2 rounded-lg text-xs transition-colors"
                >
                  Retirar
                </button>
              </div>

              {cajeroMessage && (
                <div className={`p-2.5 rounded-lg text-xs border ${
                  cajeroMessage.type === 'success' 
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300' 
                    : 'bg-rose-950/60 border-rose-800 text-rose-300'
                }`}>
                  {cajeroMessage.text}
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Historial de Transacciones</h4>
            <div className="space-y-2 max-h-[220px] overflow-y-auto">
              {transactions.map((tx) => (
                <div key={tx.id} className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <span className={`font-semibold ${tx.type === 'Deposito' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {tx.type === 'Deposito' ? '+ Depósito' : '- Retiro'}
                    </span>
                    <span className="text-slate-500 text-[10px] ml-2">{tx.date}</span>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-white">${tx.amount.toFixed(2)}</div>
                    <div className="text-slate-500 text-[10px]">Saldo: ${tx.balanceAfter.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MINI APP 2: GESTION DE NOTAS */}
      {activeApp === 'notas' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">Registrar Calificación</h4>
            <form onSubmit={handleAddStudent} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nombre Alumno</label>
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Ej. Mateo Rivera"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nota (0.0 a 10.0)</label>
                <input
                  type="number"
                  step="0.1"
                  value={newStudentGrade}
                  onChange={(e) => setNewStudentGrade(e.target.value)}
                  placeholder="Ej. 8.5"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Agregar Alumno
              </button>
            </form>

            <div className="mt-4 p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs">
              <div className="text-slate-400 mb-1">Promedio General del Grupo:</div>
              <div className="text-xl font-mono font-bold text-amber-400">{avgGrade} / 10.0</div>
            </div>
          </div>

          <div className="md:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Lista de Estudiantes y Estado</h4>
            <div className="space-y-2 max-h-[250px] overflow-y-auto">
              {students.map((st) => {
                const aprobado = st.grade >= 6.0;
                return (
                  <div key={st.id} className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-semibold text-white">{st.name}</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-amber-300 font-bold">{st.grade.toFixed(1)}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-sans ${aprobado ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'}`}>
                        {aprobado ? 'Aprobado' : 'Reprobado'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MINI APP 3: QUIZ TRIVIA */}
      {activeApp === 'quiz' && (
        <div className="bg-slate-950/70 p-5 rounded-xl border border-slate-800 max-w-xl mx-auto">
          {!quizCompleted ? (
            <div>
              <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
                <span>Pregunta {currentQuizIndex + 1} de {quizQuestions.length}</span>
                <span className="text-amber-400 font-bold">Puntuación: {quizScore}</span>
              </div>

              <h4 className="text-sm font-semibold text-white mb-4">
                {quizQuestions[currentQuizIndex].question}
              </h4>

              <div className="space-y-2 mb-4">
                {quizQuestions[currentQuizIndex].options.map((option, idx) => {
                  let btnStyle = 'bg-slate-900 border-slate-800 hover:border-amber-500 text-slate-200';
                  if (showQuizResult) {
                    if (idx === quizQuestions[currentQuizIndex].correctAnswer) {
                      btnStyle = 'bg-emerald-950 border-emerald-600 text-emerald-200';
                    } else if (idx === selectedOption) {
                      btnStyle = 'bg-rose-950 border-rose-600 text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(idx)}
                      disabled={showQuizResult}
                      className={`w-full p-3 text-left rounded-lg border text-xs transition-all ${btnStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {showQuizResult && (
                <div className="space-y-3">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-300">
                    <span className="font-semibold text-amber-400 block mb-1">Explicación:</span>
                    {quizQuestions[currentQuizIndex].explanation}
                  </div>

                  <button
                    onClick={handleNextQuestion}
                    className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 rounded-lg text-xs transition-colors"
                  >
                    Siguiente Pregunta &rarr;
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-white mb-1">¡Quiz Completado!</h4>
              <p className="text-xs text-slate-400 mb-4">
                Tu resultado final es {quizScore} de {quizQuestions.length} respuestas correctas.
              </p>
              <button
                onClick={handleRestartQuiz}
                className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reintentar Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* MINI APP 4: AGENDA DE TAREAS */}
      {activeApp === 'agenda' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">Añadir Tarea Pendiente</h4>
            <form onSubmit={handleAddTask} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Descripción de la Tarea</label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Ej. Revisar excepciones try/catch"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Prioridad</label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Alta">Alta</option>
                  <option value="Media">Media</option>
                  <option value="Baja">Baja</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Agregar a la Lista
              </button>
            </form>
          </div>

          <div className="md:col-span-7 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Lista de Tareas ({tasks.filter(t => !t.completed).length} pendientes)</h4>
            <div className="space-y-2 max-h-[250px] overflow-y-auto">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs transition-opacity ${
                    task.completed ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="rounded border-slate-700 text-amber-500 focus:ring-amber-500"
                    />
                    <span className={`text-slate-200 ${task.completed ? 'line-through' : ''}`}>
                      {task.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${
                      task.priority === 'Alta' ? 'bg-rose-950 text-rose-300 border-rose-800' :
                      task.priority === 'Media' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                      'bg-slate-800 text-slate-300 border-slate-700'
                    }`}>
                      {task.priority}
                    </span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
