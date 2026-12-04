// Banco de contenidos del Tema 2 que subió el usuario: «Selección de equipos informáticos de telecomunicaciones»
// (unidad 1 del libro «Sistemas informáticos y redes locales», C. Valdivia, Paraninfo, 2.ª ed. 2020).
// Versión para clase (pedida por Cero): se juega en directo con unos 30 alumnos y poco tiempo, así que hay
// pocos elementos y todos los textos son cortos, para leerlos de un vistazo.
const PACK_SIRL_TEMA2 = {
  id: "sirl-tema2-equipos",
  title: "SIRL · Tema 2. Equipos",
  subtitle: "Cómo está hecho un ordenador: CPU, buses, placa, puertos, discos y periféricos.",
  source: "Sistemas informáticos y redes locales (Paraninfo), unidad «Selección de equipos informáticos de telecomunicaciones»",
  builtin: true,
  sections: [
    { id: "s1", name: "Arquitectura" },
    { id: "s2", name: "Buses y lenguajes" },
    { id: "s3", name: "Microprocesadores" },
    { id: "s4", name: "Placa y buses" },
    { id: "s5", name: "Puertos y discos" },
    { id: "s6", name: "Software y periféricos" }
  ],
  concepts: [
    { sec: "s1", term: "CPU", def: "Interpreta y ejecuta las instrucciones." },
    { sec: "s1", term: "ALU", def: "Hace las operaciones aritméticas y lógicas." },
    { sec: "s1", term: "Unidad de control", def: "Dirige el micro: interpreta y envía órdenes." },
    { sec: "s1", term: "RAM", def: "Memoria de lectura y escritura. Se borra al apagar." },
    { sec: "s1", term: "ROM", def: "Memoria de solo lectura, con el arranque." },
    { sec: "s1", term: "BIOS", def: "Firmware de arranque del ordenador." },
    { sec: "s2", term: "Bus de direcciones", def: "Elige la posición de memoria. Un solo sentido." },
    { sec: "s2", term: "Bus de datos", def: "Lleva los datos. Va en los dos sentidos." },
    { sec: "s2", term: "Bus de control", def: "Lleva órdenes como leer o escribir." },
    { sec: "s2", term: "Lenguaje máquina", def: "Ceros y unos que el micro ejecuta directamente." },
    { sec: "s2", term: "Ensamblador", def: "Lenguaje con nemónicos como LDA o JMP." },
    { sec: "s2", term: "Compilador", def: "Traduce todo el programa de una vez." },
    { sec: "s2", term: "Intérprete", def: "Traduce y ejecuta línea a línea." },
    { sec: "s3", term: "Memoria caché", def: "Memoria muy rápida junto a la CPU." },
    { sec: "s3", term: "CISC", def: "Muchas instrucciones complejas." },
    { sec: "s3", term: "RISC", def: "Pocas instrucciones, simples y rápidas." },
    { sec: "s3", term: "Multinúcleo", def: "Varios procesadores en un solo chip." },
    { sec: "s3", term: "Pipeline", def: "Solapa las fases de varias instrucciones." },
    { sec: "s4", term: "Placa base", def: "Tarjeta donde se conectan todos los componentes." },
    { sec: "s4", term: "Chipset", def: "Chips de la placa que controlan sus funciones." },
    { sec: "s4", term: "Puente norte", def: "Controla memoria y gráficos." },
    { sec: "s4", term: "Puente sur", def: "Controla USB, discos y E/S lentas." },
    { sec: "s4", term: "PCI-Express", def: "Bus de expansión serie con carriles (lanes)." },
    { sec: "s5", term: "USB", def: "Puerto serie para hasta 127 dispositivos." },
    { sec: "s5", term: "SSD", def: "Disco sin partes móviles, con memoria flash." },
    { sec: "s5", term: "NAS", def: "Disco compartido conectado a la red." },
    { sec: "s5", term: "Full-Duplex", def: "Transmite en los dos sentidos a la vez." },
    { sec: "s6", term: "SAI", def: "Da corriente si se va la luz." },
    { sec: "s6", term: "Sistema operativo", def: "Software que gestiona el ordenador." },
    { sec: "s6", term: "Freeware", def: "Programa gratis, sin acceso al código." },
    { sec: "s6", term: "Software libre", def: "Se puede usar, copiar y cambiar el código." }
  ],
  questions: [
    { sec: "s1", q: "¿Qué parte hace las operaciones?", options: ["ALU", "RAM", "ROM", "BIOS"], a: 0, why: "ALU: unidad aritmética-lógica." },
    { sec: "s1", q: "¿Qué memoria se borra al apagar?", options: ["RAM", "ROM", "BIOS", "Flash"], a: 0, why: "La RAM es volátil." },
    { sec: "s1", q: "¿Dónde están los programas de arranque?", options: ["ROM", "RAM", "Caché", "Disco"], a: 0, why: "La ROM es de solo lectura." },
    { sec: "s1", q: "¿Qué marca el ritmo del sistema?", options: ["El reloj", "La ALU", "El bus", "La RAM"], a: 0, why: "Su frecuencia, en hercios, fija la velocidad." },
    { sec: "s1", q: "¿Cómo se llama el firmware del PC?", options: ["BIOS", "RAM", "CPU", "USB"], a: 0, why: "Tiene el arranque y el Setup." },
    { sec: "s2", q: "¿Qué bus va en los dos sentidos?", options: ["Datos", "Direcciones", "Control", "Ninguno"], a: 0, why: "Datos: se lee o se escribe." },
    { sec: "s2", q: "¿Qué bus fija la memoria máxima?", options: ["Direcciones", "Datos", "Control", "USB"], a: 0, why: "Más líneas, más posiciones." },
    { sec: "s2", q: "¿Cuántos bits tiene un byte?", options: ["8", "4", "16", "1024"], a: 0, why: "1 byte = 8 bits." },
    { sec: "s2", q: "LDA y JMP son de...", options: ["Ensamblador", "Alto nivel", "Lenguaje máquina", "HTML"], a: 0, why: "Son nemónicos." },
    { sec: "s2", q: "¿Cuál es de alto nivel?", options: ["PASCAL", "Ensamblador", "10101001", "LDA"], a: 0, why: "Como FORTRAN, BASIC o C." },
    { sec: "s3", q: "¿Qué memoria es la más rápida?", options: ["Caché", "RAM", "Disco duro", "Pen drive"], a: 0, why: "Está junto a la CPU." },
    { sec: "s3", q: "Pocas instrucciones y simples:", options: ["RISC", "CISC", "BIOS", "ROM"], a: 0, why: "RISC = juego reducido." },
    { sec: "s3", q: "¿En qué se mide la velocidad del micro?", options: ["Hercios", "Bytes", "Voltios", "Píxeles"], a: 0, why: "Por ejemplo, GHz." },
    { sec: "s3", q: "Varios núcleos en un chip es...", options: ["Multinúcleo", "RISC", "Caché", "Chipset"], a: 0, why: "Trabajan en paralelo." },
    { sec: "s3", q: "¿Qué arquitectura usa microcódigo?", options: ["CISC", "RISC", "Ambas", "Ninguna"], a: 0, why: "RISC lo elimina." },
    { sec: "s4", q: "¿Qué controla el puente norte?", options: ["Memoria y gráficos", "USB", "Sonido", "Teclado"], a: 0, why: "Lo rápido va al norte." },
    { sec: "s4", q: "¿Qué controla el puente sur?", options: ["USB y discos", "Memoria", "Gráficos", "La CPU"], a: 0, why: "Lo lento va al sur." },
    { sec: "s4", q: "¿Qué bus de expansión es el actual?", options: ["PCI-Express", "ISA", "AGP", "VLB"], a: 0, why: "Serie, con carriles." },
    { sec: "s4", q: "AGP era solo para...", options: ["Gráficas", "Sonido", "Red", "Discos"], a: 0, why: "Tarjetas gráficas 3D." },
    { sec: "s4", q: "Formato de placa de Intel, de 1995:", options: ["ATX", "Baby-AT", "Rack", "XT"], a: 0, why: "Hoy también hay Micro-ATX." },
    { sec: "s5", q: "¿Cuántos dispositivos admite USB?", options: ["127", "63", "8", "2"], a: 0, why: "FireWire admite 63." },
    { sec: "s5", q: "¿Qué disco no tiene partes móviles?", options: ["SSD", "Disco duro", "DVD", "Cinta"], a: 0, why: "Usa memoria flash." },
    { sec: "s5", q: "Un teléfono transmite en...", options: ["Full-Duplex", "Simplex", "Half-Duplex", "Paralelo"], a: 0, why: "Los dos hablan a la vez." },
    { sec: "s5", q: "La radio FM transmite en...", options: ["Simplex", "Full-Duplex", "Half-Duplex", "USB"], a: 0, why: "Un solo sentido." },
    { sec: "s5", q: "¿Qué disco óptico guarda más?", options: ["Blu-ray", "DVD", "CD", "Disquete"], a: 0, why: "Usa láser azul." },
    { sec: "s6", q: "¿Para qué sirve un SAI?", options: ["Dar luz si hay apagón", "Imprimir", "Enfriar", "Ver vídeo"], a: 0, why: "Sistema de alimentación ininterrumpida." },
    { sec: "s6", q: "Windows es software de...", options: ["Sistema", "Aplicación", "Programación", "Juego"], a: 0, why: "Es un sistema operativo." },
    { sec: "s6", q: "Prueba 30 días y luego pagas:", options: ["Shareware", "Freeware", "Software libre", "Adware"], a: 0, why: "Si convence, se compra." },
    { sec: "s6", q: "¿Cuál es de entrada?", options: ["Teclado", "Monitor", "Impresora", "Altavoz"], a: 0, why: "Mete datos al ordenador." },
    { sec: "s6", q: "¿Qué impresora es de impacto?", options: ["Matricial", "Láser", "Inyección", "Térmica"], a: 0, why: "Golpea el papel con agujas." }
  ],
  tf: [
    { sec: "s1", s: "La RAM se borra al apagar.", a: true, why: "Es volátil." },
    { sec: "s1", s: "La ROM se puede escribir siempre.", a: false, why: "Es de solo lectura." },
    { sec: "s2", s: "El bus de datos es bidireccional.", a: true, why: "Lee y escribe." },
    { sec: "s2", s: "Un compilador traduce línea a línea.", a: false, why: "Eso es el intérprete." },
    { sec: "s3", s: "RISC usa instrucciones simples.", a: true, why: "Juego reducido." },
    { sec: "s3", s: "La caché es más lenta que la RAM.", a: false, why: "Es más rápida." },
    { sec: "s4", s: "El puente sur controla los USB.", a: true, why: "Y los discos." },
    { sec: "s4", s: "ISA es más moderno que PCI-Express.", a: false, why: "ISA es de 1981." },
    { sec: "s5", s: "Un SSD tiene discos que giran.", a: false, why: "Usa memoria flash." },
    { sec: "s5", s: "USB admite hasta 127 dispositivos.", a: true, why: "FireWire, 63." },
    { sec: "s6", s: "El monitor es de salida.", a: true, why: "Muestra información." },
    { sec: "s6", s: "El freeware deja ver el código.", a: false, why: "Eso es el software libre." }
  ],
  cloze: [
    { sec: "s1", text: "La ___ hace las operaciones.", answer: "ALU", hint: "Aritmética-lógica" },
    { sec: "s1", text: "La memoria ___ se borra al apagar.", answer: "RAM", hint: "Volátil" },
    { sec: "s2", text: "Un byte tiene ___ bits.", answer: "8", alt: ["ocho"], hint: "Menos de 10" },
    { sec: "s2", text: "El bus de ___ va en dos sentidos.", answer: "datos", hint: "Lee y escribe" },
    { sec: "s3", text: "La memoria ___ es la más rápida.", answer: "caché", alt: ["cache"], hint: "Junto a la CPU" },
    { sec: "s4", text: "El puente ___ controla la memoria.", answer: "norte", hint: "Arriba en la placa" },
    { sec: "s4", text: "La placa de Intel de 1995 es ___.", answer: "ATX", hint: "Tres letras" },
    { sec: "s5", text: "El disco ___ usa memoria flash.", answer: "SSD", hint: "Sin partes móviles" },
    { sec: "s5", text: "USB admite ___ dispositivos.", answer: "127", hint: "Más de 100" },
    { sec: "s6", text: "El ___ da luz en un apagón.", answer: "SAI", hint: "Tres letras" }
  ],
  sort: [
    { sec: "s1", title: "¿RAM o ROM?", cats: ["RAM", "ROM"], items: [
      { t: "Lectura y escritura", c: 0 }, { t: "Se borra al apagar", c: 0 }, { t: "Datos en uso", c: 0 },
      { t: "Solo lectura", c: 1 }, { t: "Arranque", c: 1 }, { t: "No se borra", c: 1 } ] },
    { sec: "s2", title: "¿Qué lenguaje es?", cats: ["Máquina", "Ensamblador", "Alto nivel"], items: [
      { t: "10101001", c: 0 }, { t: "Ceros y unos", c: 0 },
      { t: "LDA", c: 1 }, { t: "JMP", c: 1 },
      { t: "PASCAL", c: 2 }, { t: "BASIC", c: 2 } ] },
    { sec: "s3", title: "¿CISC o RISC?", cats: ["CISC", "RISC"], items: [
      { t: "Muchas instrucciones", c: 0 }, { t: "Usa microcódigo", c: 0 }, { t: "Varios ciclos", c: 0 },
      { t: "Pocas instrucciones", c: 1 }, { t: "Sin microcódigo", c: 1 }, { t: "Formato fijo", c: 1 } ] },
    { sec: "s4", title: "¿Puente norte o sur?", cats: ["Norte", "Sur"], items: [
      { t: "Memoria", c: 0 }, { t: "Gráficos", c: 0 }, { t: "Bus del sistema", c: 0 },
      { t: "USB", c: 1 }, { t: "Discos", c: 1 }, { t: "Reloj de tiempo real", c: 1 } ] },
    { sec: "s5", title: "¿Magnético, óptico o flash?", cats: ["Magnético", "Óptico", "Flash"], items: [
      { t: "Disco duro", c: 0 }, { t: "Cinta", c: 0 },
      { t: "DVD", c: 1 }, { t: "Blu-ray", c: 1 },
      { t: "SSD", c: 2 }, { t: "Pen drive", c: 2 } ] },
    { sec: "s6", title: "¿Entrada o salida?", cats: ["Entrada", "Salida"], items: [
      { t: "Teclado", c: 0 }, { t: "Ratón", c: 0 }, { t: "Escáner", c: 0 },
      { t: "Monitor", c: 1 }, { t: "Impresora", c: 1 }, { t: "Altavoz", c: 1 } ] }
  ],
  order: [
    { sec: "s2", title: "Del código al programa", steps: ["Escribir el código", "Compilar", "Enlazar", "Ejecutar"] },
    { sec: "s4", title: "Buses, del más antiguo al más nuevo", steps: ["ISA", "PCI", "AGP", "PCI-Express"] },
    { sec: "s5", title: "USB, de más lento a más rápido", steps: ["USB 1.1", "USB 2.0", "USB 3.0", "USB 3.2"] },
    { sec: "s5", title: "Preparar un disco duro", steps: ["Formato a bajo nivel", "Particionar", "Formato a alto nivel"] }
  ],
  explain: [
    { sec: "s1", q: "¿En qué se diferencian RAM y ROM?", model: "La RAM se lee y se escribe y se borra al apagar. La ROM solo se lee y guarda el arranque." },
    { sec: "s2", q: "¿Compilador o intérprete?", model: "El compilador traduce todo de una vez. El intérprete, línea a línea, y es más lento." },
    { sec: "s3", q: "¿CISC o RISC: qué los diferencia?", model: "CISC tiene muchas instrucciones complejas. RISC tiene pocas, simples y rápidas." },
    { sec: "s6", q: "¿Para qué sirve un SAI?", model: "Da corriente durante un apagón para guardar el trabajo y apagar bien." }
  ]
};
