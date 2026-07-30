export type ModuleId = 'opcion-1' | 'opcion-2' | 'opcion-3' | 'opcion-4' | 'opcion-5' | 'opcion-6' | 'opcion-7';

export interface ModuleInfo {
  id: ModuleId;
  number: number;
  title: string;
  badge: string;
  shortDescription: string;
  iconName: string;
  difficulty: 'Fácil' | 'Intermedio' | 'Avanzado';
  estimatedMinutes: number;
  topics: string[];
  suggestedExerciseTitle: string;
  suggestedExerciseDescription: string;
  theoryContent: {
    summary: string;
    keyPoints: string[];
    codeExampleJava: string;
    explanation: string;
    detailedSections?: {
      title: string;
      content: string;
      codeSnippet?: string;
    }[];
    commonPitfalls?: string[];
    bestPractices?: string[];
    complexityNotes?: string;
  };
  exercisesList?: {
    id: string;
    title: string;
    description: string;
    solutionSnippetJava: string;
  }[];
}

export interface Contact {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  categoria: 'Amigo' | 'Trabajo' | 'Familia' | 'Otro';
}

export interface PersonaObj {
  id: string;
  nombre: string;
  edad: number;
  email: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface BankTransaction {
  id: string;
  type: 'Deposito' | 'Retiro';
  amount: number;
  date: string;
  balanceAfter: number;
}

export interface TaskItem {
  id: string;
  title: string;
  priority: 'Alta' | 'Media' | 'Baja';
  completed: boolean;
}

export interface StudentGrade {
  id: string;
  name: string;
  grade: number;
}

export interface VirtualFile {
  filename: string;
  content: string;
  createdAt: string;
}

export interface NoteItem {
  moduleId: ModuleId;
  content: string;
  updatedAt: string;
}
