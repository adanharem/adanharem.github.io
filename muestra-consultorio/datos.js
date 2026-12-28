// Aquí se cambia lo principal de cada consultorio. Precios en pesos mexicanos.
// Consultorio, precios, sucursales y horarios de esta muestra son ficticios.
const CONSULTORIO = {
  nombre: "Dental Marea",
  // Con una sola sucursal, la página deja de preguntar cuál.
  // whatsapp: con lada de país y sin espacios, "5215512345678". Vacío = quien prueba elige el chat.
  sucursales: [
    { id: "centro", nombre: "Centro", direccion: "Aquí va la dirección y el mapa", whatsapp: "" },
    { id: "plaza", nombre: "Plaza", direccion: "Aquí va la dirección y el mapa", whatsapp: "" }
  ],
  // Horas de inicio de cita por día: 0 domingo, 1 lunes ... 6 sábado. Lista vacía = cerrado.
  horario: {
    0: [],
    1: ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00", "19:00"],
    2: ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00", "19:00"],
    3: ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00", "19:00"],
    4: ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00", "19:00"],
    5: ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00", "19:00"],
    6: ["09:00", "10:00", "11:00", "12:00", "13:00"]
  },
  cerrado: ["2027-01-01"],   // Días festivos y vacaciones
  diasVisibles: 12,
  servicios: [
    { id: "valoracion", nombre: "Valoración", precio: 0, minutos: 30, texto: "Revisión y plan de tratamiento con costos." },
    { id: "limpieza", nombre: "Limpieza dental", precio: 600, minutos: 45, texto: "Retiro de sarro y pulido." },
    { id: "resina", nombre: "Resina", precio: 750, minutos: 60, texto: "Restauración del color de tu diente." },
    { id: "ortodoncia", nombre: "Ortodoncia", precio: 900, minutos: 45, texto: "Control mensual de brackets o alineadores." },
    { id: "endodoncia", nombre: "Endodoncia", precio: 2800, minutos: 90, texto: "Tratamiento de conductos." },
    { id: "blanqueamiento", nombre: "Blanqueamiento", precio: 2200, minutos: 60, texto: "Se realiza en el consultorio, previa revisión." }
  ]
};
