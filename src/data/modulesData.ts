import { ModuleInfo } from '../types';

export const MODULES_DATA: ModuleInfo[] = [
  {
    id: 'opcion-1',
    number: 1,
    title: 'Estructuras de datos fundamentales',
    badge: 'Muy recomendado',
    shortDescription: 'Manejo esencial de Arrays unidimensionales/multidimensionales, ArrayList (listas dinámicas) y HashMap (clave-valor) combinados con bucles.',
    iconName: 'Database',
    difficulty: 'Intermedio',
    estimatedMinutes: 45,
    topics: [
      'Arrays unidimensionales y multidimensionales',
      'ArrayList (listas dinámicas de la JVM)',
      'HashMap (almacenamiento clave-valor hashing)',
      'Recorridos con bucles (for, for-each, iteradores)',
      'Operaciones comunes: Búsqueda, ordenación y filtrado'
    ],
    suggestedExerciseTitle: 'Gestor de Lista de Contactos (ArrayList + HashMap)',
    suggestedExerciseDescription: 'Crea un programa en Java para gestionar contactos (nombre, teléfono, email) usando ArrayList para el listado general y HashMap para búsquedas rápidas por nombre. Permite agregar, buscar por nombre, eliminar y listar todos.',
    theoryContent: {
      summary: 'Las estructuras de datos permiten almacenar y organizar la información eficientemente en memoria RAM. Mientras los Arrays tienen un tamaño estático contiguo, ArrayList crece dinámicamente y HashMap permite acceso ultrasónico en tiempo O(1) promedio mediante pares clave-valor.',
      keyPoints: [
        'Arrays: Tamaño fijo en memoria, acceso instantáneo por índice cero-basado (arr[i]) en tiempo O(1).',
        'ArrayList: Colección dinámica basada en un arreglo interno redimensionable. Métodos principales: add(), get(), remove(), size(), contains().',
        'HashMap: Estructura de mapeo (Key -> Value) basada en funciones Hash. Búsqueda instantánea mediante map.get(clave) y map.containsKey(clave).',
        'Bucle For-Each: Sintaxis limpia para recorrer colecciones sin manipular índices manuales (for(Contacto c : lista)).'
      ],
      codeExampleJava: `import java.util.ArrayList;
import java.util.HashMap;

public class GestionContactos {
    public static void main(String[] args) {
        // ArrayList para mantener el orden de inserción
        ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Carlos");
        nombres.add("Ana");
        nombres.add("Beatriz");

        // HashMap para buscar teléfono rápidamente por nombre (Clave)
        HashMap<String, String> agenda = new HashMap<>();
        agenda.put("Carlos", "555-0192");
        agenda.put("Ana", "555-0144");
        agenda.put("Beatriz", "555-0188");

        // Recorrido con bucle for-each y búsqueda
        System.out.println("--- LISTA DE CONTACTOS ---");
        for (String nombre : nombres) {
            String telefono = agenda.get(nombre);
            System.out.println("Contacto: " + nombre + " | Tel: " + telefono);
        }

        // Búsqueda rápida en HashMap O(1)
        String busqueda = "Ana";
        if (agenda.containsKey(busqueda)) {
            System.out.println("\\nTeléfono de " + busqueda + ": " + agenda.get(busqueda));
        }
    }
}`,
      explanation: 'El ejemplo demuestra cómo combinar ArrayList (para la secuencia ordenada) con HashMap (para búsquedas por nombre). El bucle for-each itera limpiamente sobre la lista.',
      detailedSections: [
        {
          title: '1. Arrays Estáticos vs Colecciones Dinámicas',
          content: 'Un Array en Java es una estructura homogénea con un tamaño fijo asignado al crearse en el Heap de la JVM. No puede cambiar de tamaño. En cambio, ArrayList implementa la interfaz List<E> y gestiona un array interno que duplica su capacidad automáticamente cuando se sobrepasa el número de elementos.',
          codeSnippet: `// Array estático de tamaño 3
int[] notas = new int[3]; 

// ArrayList dinámico (sin límite fijo)
ArrayList<Integer> notasDinamicas = new ArrayList<>();
notasDinamicas.add(18);`
        },
        {
          title: '2. Mapeo Rápido con HashMap (Key-Value)',
          content: 'HashMap<K, V> almacena pares de clave y valor usando una función Hash (hashCode()). Calcula la posición interna (bucket) a partir de la clave. Esto permite que la búsqueda con containsKey() o get() tome un tiempo constante promedio O(1), sin importar si la lista tiene 10 o 1,000,000 de elementos.',
          codeSnippet: `HashMap<String, Double> precios = new HashMap<>();
precios.put("Manzana", 1.50);
precios.put("Banana", 0.80);

// Búsqueda en O(1)
if (precios.containsKey("Manzana")) {
    double precio = precios.get("Manzana");
}`
        },
        {
          title: '3. Patrones de Recorrido: for clásico, for-each e Iterador',
          content: 'Para recorrer un ArrayList o Array puedes usar el bucle for con índice i (necesario cuando requieres la posición o modificar el array por índice), el bucle for-each (más legible), o un Iterator si necesitas eliminar elementos durante el recorrido sin causar ConcurrentModificationException.',
          codeSnippet: `// Iterador seguro para eliminación
java.util.Iterator<String> it = nombres.iterator();
while (it.hasNext()) {
    String n = it.next();
    if (n.equals("Ana")) it.remove(); // Eliminación segura
}`
        }
      ],
      commonPitfalls: [
        'ArrayIndexOutOfBoundsException: Intentar acceder a un índice mayor o igual a length (ej. arr[arr.length]).',
        'ConcurrentModificationException: Intentar borrar elementos de un ArrayList con lista.remove() dentro de un bucle for-each.',
        'NullPointerException: Ocurre si intentas llamar métodos sobre el resultado de map.get(clave) cuando la clave no existe en el HashMap.',
        'Usar primitivos directamente en colecciones: ArrayList no acepta int, double o boolean. Debe usarse la clase envolvente (Integer, Double, Boolean).'
      ],
      bestPractices: [
        'Usa la interfaz como el tipo de la variable (programar hacia interfaces): List<String> lista = new ArrayList<>(); Map<String, Integer> map = new HashMap<>();',
        'Si conoces la cantidad aproximada de elementos, define la capacidad inicial del ArrayList para evitar reasignaciones de memoria: new ArrayList<>(100).',
        'Utiliza el bucle for-each por defecto a menos que necesites el índice numérico explícito.'
      ],
      complexityNotes: 'Array/ArrayList: Acceso por índice O(1), Búsqueda por valor O(N). HashMap: Búsqueda y modificación por clave O(1) promedio.'
    }
  },
  {
    id: 'opcion-2',
    number: 2,
    title: 'Métodos y modularización',
    badge: 'Limpieza de código',
    shortDescription: 'Aprende a descomponer tu código en funciones y métodos para reutilizar lógica, reducir redundancia (DRY) y facilitar pruebas.',
    iconName: 'Code2',
    difficulty: 'Fácil',
    estimatedMinutes: 30,
    topics: [
      'Declaración de métodos (parámetros y valores de retorno)',
      'Principios de Modularidad y DRY (Don\'t Repeat Yourself)',
      'Ámbito de variables (Scope) y paso de parámetros',
      'Refactorización de bucles repetitivos en métodos especializados',
      'Sobrecarga de métodos (Method Overloading)'
    ],
    suggestedExerciseTitle: 'Refactorizador de Ejercicios de Bucles',
    suggestedExerciseDescription: 'Refactoriza tus ejercicios previos de bucles extrayendo la lógica a métodos reutilizables. Por ejemplo: esPrimo(int n) devuelve boolean, calcularPromedio(double[] valores) devuelve double, e invertirTexto(String s).',
    theoryContent: {
      summary: 'La modularización consiste en dividir un problema grande en partes más pequeñas y manejables (métodos). Esto evita la duplicación de código (Principio DRY) y hace que el programa principal sea intuitivo, legible y fácil de probar.',
      keyPoints: [
        'Sintaxis: modificador retorno nombreMetodo(parametros) { ... return resultado; }',
        'Tipos de retorno: primitivos (int, double, boolean), objetos (String, ArrayList), o void (si no retorna valor).',
        'Paso de parámetros en Java: Java pasa argumentos SIEMPRE por valor. Para objetos, se pasa una copia de la referencia.',
        'Aislamiento de errores: Si falla una regla de negocio, sabrás exactamente en qué método ocurrió el problema.',
        'Pruebas unitarias: Es infinitamente más fácil probar un método individual esPrimo() que depurar un programa monolítico.'
      ],
      codeExampleJava: `public class ModularizacionEjemplo {

    // Método que verifica si un número es primo
    public static boolean esPrimo(int numero) {
        if (numero <= 1) return false;
        for (int i = 2; i <= Math.sqrt(numero); i++) {
            if (numero % i == 0) return false;
        }
        return true;
    }

    // Método que calcula el promedio de un array
    public static double calcularPromedio(double[] notas) {
        if (notas == null || notas.length == 0) return 0.0;
        double suma = 0;
        for (double nota : notas) {
            suma += nota;
        }
        return suma / notas.length;
    }

    public static void main(String[] args) {
        int num = 17;
        System.out.println("¿El número " + num + " es primo?: " + esPrimo(num));

        double[] calificaciones = {8.5, 9.0, 7.5, 10.0};
        System.out.println("Promedio general: " + calcularPromedio(calificaciones));
    }
}`,
      explanation: 'Observa cómo main() queda sumamente limpio e intuitivo al delegar los algoritmos a los métodos esPrimo() y calcularPromedio().',
      detailedSections: [
        {
          title: '1. Anatomía y Firma de un Método',
          content: 'La firma de un método en Java está definida por su nombre y la secuencia de tipos de sus parámetros. El tipo de retorno especifica qué dato entregará la función al terminar con la sentencia return.',
          codeSnippet: `// Firma: sumar(int, int)
public static int sumar(int a, int b) {
    return a + b;
}`
        },
        {
          title: '2. Paso de Parámetros: Primitivos vs Referencias a Objetos',
          content: 'En Java los argumentos se pasan siempre por valor. Al pasar un primitivo (int, double), se copia su valor numérico; cambiar la variable dentro del método NO altera la variable externa. Sin embargo, al pasar un objeto (Array, ArrayList), se copia la referencia a memoria, por lo que modificar el contenido del objeto afectará al objeto original.',
          codeSnippet: `public static void duplicar(int x, int[] arr) {
    x = x * 2; // No afecta el 'x' exterior
    arr[0] = arr[0] * 2; // SÍ modifica el array exterior
}`
        },
        {
          title: '3. Sobrecarga de Métodos (Overloading)',
          content: 'Permite definir múltiples métodos con el mismo nombre dentro de la misma clase, siempre que tengan diferente cantidad o tipo de parámetros. El compilador elige cuál ejecutar según los argumentos pasados.',
          codeSnippet: `public static int multiplicar(int a, int b) { return a * b; }
public static double multiplicar(double a, double b) { return a * b; }`
        }
      ],
      commonPitfalls: [
        'Olvidar incluir la sentencia "return" en métodos que declaran un tipo de retorno distinto de void.',
        'Crear métodos "monstruo" de más de 50 líneas que hacen múltiples tareas desconectadas.',
        'Modificar arrays u objetos dentro de un método por accidente creyendo que se trabajaba en una copia aislada.'
      ],
      bestPractices: [
        'Aplica el Principio de Responsabilidad Única (SRP): Cada método debe hacer una sola cosa y hacerla bien.',
        'Nombra los métodos con verbos en camelCase que describan su acción exactas (ej. calcularTotal, validarFormulario).',
        'Mantén la cantidad de parámetros baja (idealmente entre 0 y 3 parámetros por método).'
      ],
      complexityNotes: 'Llamar a un método implica colocar un marco de pila (Stack Frame) en la Call Stack de la JVM, costo insignificante en comparación con la legibilidad ganada.'
    }
  },
  {
    id: 'opcion-3',
    number: 3,
    title: 'Proyecto integrador (Mini-aplicación)',
    badge: 'Aplicación Práctica',
    shortDescription: 'Combina bucles, condicionales, colecciones y métodos en la creación de programas completos y funcionales desde cero.',
    iconName: 'LayoutGrid',
    difficulty: 'Intermedio',
    estimatedMinutes: 60,
    topics: [
      'Integración de estructuras de control y colecciones',
      'Diseño de interfaces por consola o interactivas',
      'Validaciones de estado y bucles de menú (while(opcion != salir))',
      '4 Ideas de proyectos: Notas, Quiz, Cajero Automático, Agenda'
    ],
    suggestedExerciseTitle: 'Construcción de una Mini-Aplicación Completa',
    suggestedExerciseDescription: 'Elige y desarrolla uno de los proyectos sugeridos: Sistema de gestión de notas, Juego de trivia/preguntas, Simulador de cajero automático con validación de saldo/PIN, o Agenda de tareas con prioridades.',
    theoryContent: {
      summary: 'Los proyectos integradores representan el puente entre conocer sintaxis suelta y ser capaz de construir software real. Reúnen menús interactivos, validaciones de entrada, modificación de colecciones y métodos estructurados.',
      keyPoints: [
        'Bucle de menú principal: Bucle do-while o while que mantiene la aplicación abierta interactuando con el usuario.',
        'Validación de datos: Evitar que el usuario introduzca valores incoherentes (ej. retirar más dinero del saldo disponible).',
        'Mantenimiento de estado: Conservar la información en colecciones durante la sesión activa.',
        'Separación de responsabilidades: Delegar las opciones del menú a métodos dedicados.'
      ],
      codeExampleJava: `import java.util.Scanner;

public class SimuladorCajero {
    private static double saldo = 1000.00;

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int opcion = 0;

        while (opcion != 4) {
            System.out.println("\\n--- CAJERO AUTOMÁTICO ---");
            System.out.println("1. Consultar Saldo");
            System.out.println("2. Depositar Dinero");
            System.out.println("3. Retirar Dinero");
            System.out.println("4. Salir");
            System.out.print("Seleccione una opción: ");
            opcion = scanner.nextInt();

            switch (opcion) {
                case 1 -> consultarSaldo();
                case 2 -> {
                    System.out.print("Monto a depositar: $");
                    double dep = scanner.nextDouble();
                    depositar(dep);
                }
                case 3 -> {
                    System.out.print("Monto a retirar: $");
                    double ret = scanner.nextDouble();
                    retirar(ret);
                }
                case 4 -> System.out.println("Gracias por usar el servicio.");
                default -> System.out.println("Opción no válida.");
            }
        }
    }

    public static void consultarSaldo() {
        System.out.println("Saldo actual: $" + saldo);
    }

    public static void depositar(double monto) {
        if (monto > 0) {
            saldo += monto;
            System.out.println("Depósito exitoso. Saldo: $" + saldo);
        } else {
            System.out.println("Monto inválido.");
        }
    }

    public static void retirar(double monto) {
        if (monto > 0 && monto <= saldo) {
            saldo -= monto;
            System.out.println("Retiro exitoso. Saldo restante: $" + saldo);
        } else {
            System.out.println("Fondos insuficientes o monto no válido.");
        }
    }
}`,
      explanation: 'Un ejemplo compacto de Cajero Automático que integra un bucle de menú while, condicionales switch/if, y métodos encapsulados.',
      detailedSections: [
        {
          title: '1. El Patrón Event Loop para Consola',
          content: 'Toda aplicación interactiva de consola requiere un bucle principal que permanece activo escuchando los comandos del usuario mediante Scanner hasta que se ingresa explícitamente la opción de salida (ej. opción 4 o 0).',
          codeSnippet: `int opcion = -1;
do {
    imprimirMenu();
    opcion = scanner.nextInt();
    procesarOpcion(opcion);
} while (opcion != 0);`
        },
        {
          title: '2. Limpieza del Buffer de Scanner',
          content: 'Un problema común en Java ocurre al usar scanner.nextInt() seguido de scanner.nextLine(). El método nextInt() consume únicamente los números, dejando el salto de línea (\\n) en el buffer. La siguiente llamada a nextLine() lee de inmediato esa cadena vacía. La solución es colocar un scanner.nextLine() de limpieza intermedia.',
          codeSnippet: `int edad = scanner.nextInt();
scanner.nextLine(); // Limpia el salto de línea del buffer
String nombreCompleto = scanner.nextLine();`
        },
        {
          title: '3. Manejo de Estado Persistente en Sesión',
          content: 'Las variables que representan el estado general de la aplicación (saldos, colecciones de objetos, historial de transacciones) deben mantenerse fuera del bucle de menú para evitar reinicializarlas en cada interacción.',
          codeSnippet: `// Estado persistente
ArrayList<String> historialTransacciones = new ArrayList<>();`
        }
      ],
      commonPitfalls: [
        'Olvidar limpiar el buffer de Scanner entre lecturas numéricas y lecturas de texto (nextLine).',
        'Permitir estados incoherentes como retirar saldo negativo o ingresar nombres vacíos.',
        'Colocar toda la lógica dentro de un solo bloque main() inmenso.'
      ],
      bestPractices: [
        'Usa estructuras switch modernas para mejorar la legibilidad del menú.',
        'Delega cada opción del menú a un método independiente (ej. ejecutarRetiro(), mostrarMenu()).',
        'Agrega mensajes claros de retroalimentación tras cada acción realizada por el usuario.'
      ],
      complexityNotes: 'Tiempo de respuesta O(1) por opción de menú. La complejidad de almacenamiento depende de las colecciones utilizadas.'
    }
  },
  {
    id: 'opcion-4',
    number: 4,
    title: 'Algoritmos y lógica de programación',
    badge: 'Desafíos Lógicos',
    shortDescription: 'Domina los algoritmos clásicos de ordenamiento, búsqueda, lógica de algoritmos recursivos y problemas típicos de entrevistas técnicas.',
    iconName: 'Cpu',
    difficulty: 'Avanzado',
    estimatedMinutes: 50,
    topics: [
      'Algoritmos de ordenamiento: Burbuja (Bubble Sort), Selección, Inserción',
      'Algoritmos de búsqueda: Búsqueda Lineal vs Búsqueda Binaria',
      'Recursividad y pensamiento lógico iterativo',
      'Problemas clásicos de entrevistas: FizzBuzz, Palíndromos, Números Perfectos, Fibonacci'
    ],
    suggestedExerciseTitle: 'Simulación Paso a Paso de Ordenamiento Burbuja',
    suggestedExerciseDescription: 'Implementa el algoritmo de ordenamiento por burbuja sobre un array de números desordenados, imprimiendo en pantalla o visualizando cada comparación e intercambio en tiempo real.',
    theoryContent: {
      summary: 'Los algoritmos son secuencias finitas de pasos lógicos estructurados para resolver un problema. Estudiar ordenamiento y búsqueda entrena tu mente para analizar la eficiencia temporal (Notación Big O) y espacial del código.',
      keyPoints: [
        'Burbuja (Bubble Sort): Compara elementos adyacentes e intercambia si están desordenados. Complejidad O(n²).',
        'Búsqueda Binaria: Requiere un array previamente ordenado. Divide el espacio de búsqueda a la mitad en cada paso O(log n).',
        'Fibonacci Optimizado: Cálculo de la serie usando bucles iterativos o memorización en lugar de recursividad ineficiente.',
        'Palíndromos: Verificar si una cadena o número se lee exactamente igual de izquierda a derecha y viceversa.'
      ],
      codeExampleJava: `public class AlgoritmoBurbuja {
    public static void ordenamientoBurbuja(int[] arr) {
        int n = arr.length;
        boolean huboIntercambio;

        for (int i = 0; i < n - 1; i++) {
            huboIntercambio = false;
            for (int j = 0; j < n - i - 1; j++) {
                // Si el elemento actual es mayor que el siguiente, se intercambian
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    huboIntercambio = true;
                }
            }
            // Si en esta pasada no hubo intercambios, el array ya está ordenado
            if (!huboIntercambio) break;
        }
    }

    public static void main(String[] args) {
        int[] numeros = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Array original: " + java.util.Arrays.toString(numeros));

        ordenamientoBurbuja(numeros);

        System.out.println("Array ordenado por Burbuja: " + java.util.Arrays.toString(numeros));
    }
}`,
      explanation: 'El algoritmo de la burbuja usa un bucle anidado. El bucle externo controla las pasadas y el interno realiza las comparaciones e intercambios adyacentes.',
      detailedSections: [
        {
          title: '1. Notación Big O y Análisis de Complejidad',
          content: 'Notación matemática utilizada para describir cómo escala el tiempo de ejecución o el espacio de memoria a medida que la entrada de datos (N) crece hacia el infinito. O(1) < O(log N) < O(N) < O(N log N) < O(N²).',
          codeSnippet: `// O(1): Acceso a índice
int x = arr[0]; 

// O(N): Búsqueda lineal
for (int i=0; i<N; i++) { ... } 

// O(N²): Bucles anidados (Bubble Sort)
for (int i=0; i<N; i++) {
    for (int j=0; j<N; j++) { ... }
}`
        },
        {
          title: '2. Búsqueda Binaria: El Poder de O(log N)',
          content: 'Si un arreglo está ORDENADO, la búsqueda binaria evalúa el elemento en el centro (mid). Si el objetivo es menor, descarta la mitad derecha; si es mayor, descarta la mitad izquierda. Reduce el problema a la mitad en cada comparación.',
          codeSnippet: `public static int busquedaBinaria(int[] arr, int objetivo) {
    int inicio = 0, fin = arr.length - 1;
    while (inicio <= fin) {
        int medio = inicio + (fin - inicio) / 2;
        if (arr[medio] == objetivo) return medio;
        if (arr[medio] < objetivo) inicio = medio + 1;
        else fin = medio - 1;
    }
    return -1; // No encontrado
}`
        },
        {
          title: '3. Recursividad vs Iteración',
          content: 'La recursividad es una técnica donde una función se invoca a sí misma. Requiere obligatoriamente un CASO BASE para detener las llamadas y evitar desbordar la pila de llamadas (StackOverflowError).',
          codeSnippet: `public static int factorial(int n) {
    if (n <= 1) return 1; // Caso base
    return n * factorial(n - 1); // Llamada recursiva
}`
        }
      ],
      commonPitfalls: [
        'Ejecutar Búsqueda Binaria en un arreglo desordenado (devuelve resultados erróneos o inconsistentes).',
        'Olvidar el Caso Base en funciones recursivas, generando StackOverflowError.',
        'Usar algoritmos cuadráticos O(N²) como Bubble Sort para conjuntos de datos masivos en producción.'
      ],
      bestPractices: [
        'En aplicaciones reales en Java, utiliza Arrays.sort() o Collections.sort() que implementan Dual-Pivot Quicksort / Timsort O(N log N).',
        'Para búsquedas frecuentes en datos estáticos, ordena primero el array y luego aplica Búsqueda Binaria.'
      ],
      complexityNotes: 'Bubble Sort: O(N²) en tiempo, O(1) en memoria espacial. Búsqueda Binaria: O(log N) en tiempo.'
    }
  },
  {
    id: 'opcion-5',
    number: 5,
    title: 'Programación Orientada a Objetos (POO)',
    badge: 'Salto Paradigmático',
    shortDescription: 'Pasa de la programación estructurada a la POO. Entiende clases, objetos, encapsulamiento (getters/setters) y colecciones de objetos.',
    iconName: 'Box',
    difficulty: 'Intermedio',
    estimatedMinutes: 50,
    topics: [
      'Concepto de Clase (Plano) y Objeto (Instancia)',
      'Atributos (estado) y Métodos (comportamiento)',
      'Constructores y palabra clave this',
      'Encapsulamiento: Modificadores de acceso (private, public) y Getters/Setters',
      'Listas de objetos: ArrayList<Objeto> con bucles de filtrado y búsqueda'
    ],
    suggestedExerciseTitle: 'Gestión de Objetos Persona con ArrayList<Persona>',
    suggestedExerciseDescription: 'Crea una clase Persona con atributos privados (nombre, edad, email) y sus correspondientes getters y setters. Luego crea un ArrayList<Persona> y usa bucles para listar, buscar y filtrar personas mayores de edad.',
    theoryContent: {
      summary: 'La POO modela entidades del mundo real combinando sus datos (atributos) y acciones (métodos) dentro de clases. Permite crear sistemas escalables, modulares, reutilizables y fáciles de mantener.',
      keyPoints: [
        'Encapsulamiento: Proteger atributos haciéndolos "private" para evitar modificaciones no autorizadas desde el exterior.',
        'Getters y Setters: Métodos públicos de lectura (get) y escritura (set) con validaciones internas.',
        'Constructor: Método especial invocado automáticamente al instanciar un objeto con "new Persona(...)".',
        'ArrayList<Persona>: Almacena instancias de la clase, permitiendo llamadas como persona.getNombre().'
      ],
      codeExampleJava: `import java.util.ArrayList;

// Definición de la Clase Persona
class Persona {
    private String nombre;
    private int edad;
    private String email;

    // Constructor
    public Persona(String nombre, int edad, String email) {
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
    }

    // Getters y Setters
    public String getNombre() { return nombre; }
    public int getEdad() { return edad; }
    public String getEmail() { return email; }

    public void setEdad(int edad) {
        if (edad >= 0) this.edad = edad;
    }

    @Override
    public String toString() {
        return "Persona{nombre='" + nombre + "', edad=" + edad + ", email='" + email + "'}";
    }
}

public class EjemploPOO {
    public static void main(String[] args) {
        ArrayList<Persona> listaPersonas = new ArrayList<>();
        listaPersonas.add(new Persona("Laura", 28, "laura@email.com"));
        listaPersonas.add(new Persona("Marcos", 16, "marcos@email.com"));
        listaPersonas.add(new Persona("Sofia", 22, "sofia@email.com"));

        System.out.println("--- PERSONAS MAYORES DE EDAD (>= 18) ---");
        for (Persona p : listaPersonas) {
            if (p.getEdad() >= 18) {
                System.out.println(p.getNombre() + " (" + p.getEdad() + " años) - " + p.getEmail());
            }
        }
    }
}`,
      explanation: 'Demuestra la creación de objetos de tipo Persona, encapsulamiento mediante private y getters, y el filtrado por edad iterando el ArrayList<Persona>.',
      detailedSections: [
        {
          title: '1. Clases vs Objetos (Plano vs Concreción)',
          content: 'Una Clase es una plantilla abstracta que define qué atributos y comportamientos tendrán las entidades. Un Objeto es una instancia concreta creada en la memoria Heap mediante el operador "new".',
          codeSnippet: `// Clase (Plano)
public class Coche {
    private String marca;
}

// Objetos (Instancias)
Coche c1 = new Coche("Toyota");
Coche c2 = new Coche("Ford");`
        },
        {
          title: '2. Encapsulamiento y Validaciones en Setters',
          content: 'Al declarar variables private, evitas que código externo asigne datos incoherentes (como edad = -50 o precio = -100). Las validaciones se centralizan en los métodos setter.',
          codeSnippet: `public void setEdad(int edad) {
    if (edad >= 0 && edad <= 120) {
        this.edad = edad;
    } else {
        System.out.println("Edad no válida");
    }
}`
        },
        {
          title: '3. El Método toString() y la Comparación de Objetos',
          content: 'Sobrescribir el método @Override toString() permite imprimir el objeto directamente con System.out.println(objeto) en un formato legible en consola. Para comparar si dos objetos son iguales en contenido, se sobrescribe equals().',
          codeSnippet: `@Override
public String toString() {
    return nombre + " (" + edad + " años)";
}`
        }
      ],
      commonPitfalls: [
        'Declarar atributos como public, perdiendo el control del encapsulamiento.',
        'Comparar objetos usando "==" en lugar de ".equals()". "==" compara las direcciones de memoria, no los datos.',
        'No inicializar objetos dentro de una lista, resultando en NullPointerException al invocar sus métodos.'
      ],
      bestPractices: [
        'Aplica inmutabilidad declarando campos como final cuando no deban cambiar tras la construcción.',
        'Sobrescribe siempre toString() en tus clases de modelo para facilitar la depuración.'
      ],
      complexityNotes: 'Instanciar un objeto reserva espacio en la memoria Heap. La llamada a métodos de un objeto tiene un tiempo constante O(1).'
    }
  },
  {
    id: 'opcion-6',
    number: 6,
    title: 'Manejo de excepciones y archivos',
    badge: 'Programación Robusta',
    shortDescription: 'Crea software resistente a fallos capturando errores de usuario (try-catch) y guardando/leyendo datos persistentes en archivos .txt.',
    iconName: 'FileText',
    difficulty: 'Avanzado',
    estimatedMinutes: 45,
    topics: [
      'Control de excepciones con bloques try, catch y finally',
      'Prevención de cierres inesperados por entradas de usuario no válidas',
      'Escritura de archivos de texto en Java (FileWriter, PrintWriter)',
      'Lectura de archivos de texto (Scanner, BufferedReader)',
      'Persistencia de datos entre ejecuciones del programa'
    ],
    suggestedExerciseTitle: 'Caja Registradora con Historial Persistente en Archivo .txt',
    suggestedExerciseDescription: 'Modifica el programa de Caja Registradora para que capture excepciones si el usuario ingresa letras en vez de números, guarde el ticket de compra en un archivo "ticket.txt" y permita cargar e imprimir tickets anteriores.',
    theoryContent: {
      summary: 'Sin manejo de excepciones, cualquier entrada inesperada detendrá el programa. Adicionalmente, el almacenamiento en archivos (.txt o .csv) permite conservar la información de forma permanente entre reinicios.',
      keyPoints: [
        'Try-Catch: El bloque try contiene el código propenso a errores; el bloque catch captura la excepción específica.',
        'Excepciones comunes: InputMismatchException, NumberFormatException, FileNotFoundException, IOException.',
        'FileWriter(filename, true): El parámetro "true" activa el modo "append" para anexar contenido sin sobrescribir el archivo.',
        'Try-With-Resources: Cierra automáticamente los archivos abiertos garantizando que no queden recursos bloqueados.'
      ],
      codeExampleJava: `import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.InputMismatchException;
import java.util.Scanner;

public class CajaRegistradoraPersistente {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        double total = 0.0;

        System.out.println("--- CAJA REGISTRADORA SEGURA ---");
        try {
            System.out.print("Ingrese precio del producto 1: $");
            double p1 = scanner.nextDouble();
            System.out.print("Ingrese precio del producto 2: $");
            double p2 = scanner.nextDouble();
            total = p1 + p2;

            // Guardar en archivo ticket.txt
            guardarTicketEnArchivo("ticket.txt", p1, p2, total);
            System.out.println("Ticket guardado exitosamente en 'ticket.txt'");

        } catch (InputMismatchException e) {
            System.err.println("Error: Debes ingresar un número decimal válido (ejemplo: 25.50).");
        }
    }

    public static void guardarTicketEnArchivo(String archivo, double p1, double p2, double total) {
        try (PrintWriter writer = new PrintWriter(new FileWriter(archivo, true))) {
            writer.println("================================");
            writer.println("   TICKET DE COMPRA VIRTUAL   ");
            writer.println("Producto 1: $" + p1);
            writer.println("Producto 2: $" + p2);
            writer.println("TOTAL COMPRA: $" + total);
            writer.println("================================");
        } catch (IOException e) {
            System.err.println("Error al escribir el archivo: " + e.getMessage());
        }
    }
}`,
      explanation: 'Combina la captura de un error de lectura por teclado con la escritura en archivo con el mecanismo try-with-resources.',
      detailedSections: [
        {
          title: '1. Jerarquía de Excepciones: Checked vs Unchecked',
          content: 'Las Checked Exceptions (ej. IOException, FileNotFoundException) son verificadas en tiempo de compilación; el compilador te obliga a tratarlas con try-catch o declararlas con throws. Las Unchecked Exceptions (ej. NullPointerException, InputMismatchException) heredan de RuntimeException y ocurren por errores lógicos durante la ejecución.',
          codeSnippet: `// Checked: Requiere try-catch obligatorio
try {
    FileReader fr = new FileReader("datos.txt");
} catch (FileNotFoundException e) {
    System.out.println("Archivo no hallado");
}`
        },
        {
          title: '2. Try-With-Resources (Java 7+)',
          content: 'Esta sintaxis simplificada asegura que todo recurso que implemente AutoCloseable (como FileWriter, Scanner o BufferedReader) se cierre automáticamente al finalizar el bloque, previniendo fuga de memoria o archivos bloqueados.',
          codeSnippet: `try (PrintWriter out = new PrintWriter(new FileWriter("log.txt", true))) {
    out.println("Registro de actividad");
} // out.close() se ejecuta automáticamente aquí`
        },
        {
          title: '3. Modo Anexar (Append) vs Sobrescribir (Overwrite)',
          content: 'Al instanciar FileWriter("archivo.txt", true), el segundo parámetro booleano activa el modo append. Si es true, el texto se agrega al final. Si es false o se omite, el archivo previo se borra por completo.',
          codeSnippet: `// Modo Append (Conservar contenido anterior)
FileWriter fw = new FileWriter("historial.txt", true);`
        }
      ],
      commonPitfalls: [
        'Dejar bloques catch vacíos (Swallowing Exceptions), lo que oculta los errores y dificulta la depuración.',
        'Olvidar cerrar los archivos cuando se usa la sintaxis tradicional sin try-with-resources.',
        'Usar rutas de archivo absolutas específicas de un sistema operativo (ej. C:\\Users\\Name) que fallan en otros entornos.'
      ],
      bestPractices: [
        'Utiliza siempre la sintaxis try-with-resources para la lectura y escritura de archivos.',
        'Proporciona mensajes de error comprensibles para el usuario final sin exponer trazas técnicas crudas.'
      ],
      complexityNotes: 'El acceso a disco es más lento que la memoria RAM. Usar buffers (BufferedWriter, BufferedReader) optimiza las lecturas/escrituras agrupándolas.'
    }
  },
  {
    id: 'opcion-7',
    number: 7,
    title: 'Refuerzo con ejercicios mixtos (Retos 16 al 20)',
    badge: 'Práctica Intensiva',
    shortDescription: 'Resuelve 5 retos algorítmicos variados diseñados para consolidar tu dominio sobre bucles, matrices, matemática discreta y números.',
    iconName: 'Dumbbell',
    difficulty: 'Avanzado',
    estimatedMinutes: 50,
    topics: [
      'Ejercicio 16: Dibujar un rombo con asteriscos',
      'Ejercicio 17: Máximo Común Divisor (MCD) con Algoritmo de Euclides',
      'Ejercicio 18: Invertir un número entero sin convertir a String',
      'Ejercicio 19: Simulación de dado de 6 caras hasta obtener un 6',
      'Ejercicio 20: Matriz 3x3 y cálculo de la traza principal'
    ],
    suggestedExerciseTitle: 'Batería de 5 Retos Algorítmicos',
    suggestedExerciseDescription: 'Ponte a prueba resolviendo individualmente cada uno de los 5 ejercicios planteados usando bucles for/while, lógica matemática de residuos (%) y arrays bidimensionales.',
    theoryContent: {
      summary: 'Estos 5 retos abarcan patrones visuales en consola, teoría de números, manipulación de dígitos numéricos, probabilidad aleatoria y matrices multidimensionales.',
      keyPoints: [
        'Ejer 16 (Rombo): Uso de bucles anidados para imprimir espacios en blanco e imprimidores de asteriscos.',
        'Ejer 17 (MCD Euclides): Bucle while(b != 0) aplicando la fórmula a % b iterativamente.',
        'Ejer 18 (Invertir número): Extracción del último dígito con % 10 y reconstrucción con invertido * 10 + digito sin usar cadenas.',
        'Ejer 19 (Dado): Bucle do-while con generador aleatorio Random.nextInt(6)+1 contando iteraciones hasta obtener un 6.',
        'Ejer 20 (Traza Matriz 3x3): Sumar únicamente los elementos donde el índice de fila coincide con el de columna (matriz[i][i]).'
      ],
      codeExampleJava: `public class RetosMixtos {
    
    // Ejercicio 16: Rombo con asteriscos
    public static void dibujarRombo(int n) {
        // Parte superior
        for (int i = 1; i <= n; i++) {
            for (int j = i; j < n; j++) System.out.print(" ");
            for (int j = 1; j <= (2 * i - 1); j++) System.out.print("*");
            System.out.println();
        }
        // Parte inferior
        for (int i = n - 1; i >= 1; i--) {
            for (int j = n; j > i; j--) System.out.print(" ");
            for (int j = 1; j <= (2 * i - 1); j++) System.out.print("*");
            System.out.println();
        }
    }

    // Ejercicio 17: MCD Euclides
    public static int mcdEuclides(int a, int b) {
        while (b != 0) {
            int temp = b;
            b = a % b;
            a = temp;
        }
        return Math.abs(a);
    }

    // Ejercicio 18: Invertir número sin String
    public static int invertirNumero(int numero) {
        int invertido = 0;
        while (numero != 0) {
            int digito = numero % 10;
            invertido = invertido * 10 + digito;
            numero /= 10;
        }
        return invertido;
    }

    public static void main(String[] args) {
        System.out.println("MCD de 48 y 18: " + mcdEuclides(48, 18));
        System.out.println("Invertido de 12345: " + invertirNumero(12345));
    }
}`,
      explanation: 'Soluciones concisas y altamente eficientes para los retos planteados en la Opción 7.',
      detailedSections: [
        {
          title: '1. Descomposición Aritmética de Patrones (Rombo)',
          content: 'Imprimir un rombo requiere calcular cuántos espacios y asteriscos van por fila. Para la mitad superior (fila i de 1 a N): la fila i contiene N - i espacios iniciales y (2 * i - 1) asteriscos.',
          codeSnippet: `for (int j = i; j < n; j++) System.out.print(" ");
for (int j = 1; j <= (2 * i - 1); j++) System.out.print("*");`
        },
        {
          title: '2. Algoritmo de Euclides para el MCD',
          content: 'El Algoritmo de Euclides establece que MCD(a, b) = MCD(b, a mod b). Se repite reasignando b = a % b hasta que b sea 0. Es enormemente más rápido que probar todos los divisores uno por uno.',
          codeSnippet: `while (b != 0) {
    int temp = b;
    b = a % b;
    a = temp;
}`
        },
        {
          title: '3. Manipulación de Números Enteros sin String',
          content: 'Extraer dígitos con el operador módulo (% 10) y acortar el número con división entera (/ 10) es una técnica fundamental que no requiere instanciar Objetos String en memoria.',
          codeSnippet: `int digito = numero % 10; // Extrae el último dígito
numero = numero / 10;     // Elimina el último dígito`
        },
        {
          title: '4. Álgebra Lineal en Matrices (Traza)',
          content: 'En una matriz cuadrada bidimensional arr[N][N], la diagonal principal la componen los elementos donde el índice de fila i es igual al índice de columna j (arr[i][i]). La traza es la suma de esos elementos.',
          codeSnippet: `int sumaTraza = 0;
for (int i = 0; i < matriz.length; i++) {
    sumaTraza += matriz[i][i];
}`
        }
      ],
      commonPitfalls: [
        'Confundir los índices de fila y columna al iterar matrices (ej. matriz[columna][fila]).',
        'Desbordamiento numérico (Overflow) al invertir números extremadamente grandes que superan Integer.MAX_VALUE.'
      ],
      bestPractices: [
        'Utiliza operadores matemáticos directos (% y /) cuando trabajes con dígitos numéricos por su velocidad extrema.',
        'Asegúrate de que las matrices sean cuadradas (filas == columnas) antes de calcular la traza.'
      ],
      complexityNotes: 'MCD de Euclides: O(log(min(a, b))). Traza de Matriz N x N: O(N) en tiempo.'
    },
    exercisesList: [
      {
        id: 'ejer-16',
        title: 'Ejercicio 16: Dibujar un rombo con asteriscos',
        description: 'Imprime un patrón geométrico de rombo perfecto en consola de tamaño N configurable utilizando bucles anidados para espacios y asteriscos.',
        solutionSnippetJava: `public static void dibujarRombo(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = i; j < n; j++) System.out.print(" ");
        for (int j = 1; j <= (2 * i - 1); j++) System.out.print("*");
        System.out.println();
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int j = n; j > i; j--) System.out.print(" ");
        for (int j = 1; j <= (2 * i - 1); j++) System.out.print("*");
        System.out.println();
    }
}`
      },
      {
        id: 'ejer-17',
        title: 'Ejercicio 17: MCD Euclides',
        description: 'Calcula el Máximo Común Divisor entre dos enteros a y b basándote en la división entera repetida del algoritmo de Euclides.',
        solutionSnippetJava: `public static int calcularMCD(int a, int b) {
    while (b != 0) {
        int temporal = b;
        b = a % b;
        a = temporal;
    }
    return Math.abs(a);
}`
      },
      {
        id: 'ejer-18',
        title: 'Ejercicio 18: Invertir un número sin usar String',
        description: 'Invierte el orden de los dígitos de un número entero (ej. 9876 -> 6789) utilizando únicamente división entera (/ 10) y módulo (% 10).',
        solutionSnippetJava: `public static int invertirNumero(int num) {
    int invertido = 0;
    while (num != 0) {
        int ultimoDigito = num % 10;
        invertido = (invertido * 10) + ultimoDigito;
        num = num / 10;
    }
    return invertido;
}`
      },
      {
        id: 'ejer-19',
        title: 'Ejercicio 19: Simular lanzamiento de dado hasta sacar 6',
        description: 'Simula tirar un dado numérico aleatorio de 6 caras repetidamente en un bucle do-while hasta obtener un 6, registrando todos los valores obtenidos y el recuento total de lanzamientos.',
        solutionSnippetJava: `public static int simularDado() {
    java.util.Random rand = new java.util.Random();
    int resultado;
    int intentos = 0;
    do {
        resultado = rand.nextInt(6) + 1;
        intentos++;
        System.out.println("Lanzamiento #" + intentos + ": Salió un " + resultado);
    } while (resultado != 6);
    return intentos;
}`
      },
      {
        id: 'ejer-20',
        title: 'Ejercicio 20: Matriz 3x3 y traza principal',
        description: 'Genera o procesa un arreglo bidimensional int[3][3] y calcula la traza de la matriz (suma de los elementos en la diagonal principal m[0][0] + m[1][1] + m[2][2]).',
        solutionSnippetJava: `public static int calcularTraza(int[][] matriz) {
    int sumaDiagonal = 0;
    for (int i = 0; i < matriz.length; i++) {
        sumaDiagonal += matriz[i][i];
    }
    return sumaDiagonal;
}`
      }
    ]
  }
];
