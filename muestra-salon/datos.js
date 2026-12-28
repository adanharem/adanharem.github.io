// TODO lo que cambia de un salón a otro está aquí. Precios en pesos mexicanos.
// Salón, precios y fechas de esta muestra son ficticios.
const SALON = {
  nombre: "Salón Mirasol",
  whatsapp: "",              // Con lada de país, sin espacios: "5215512345678". Vacío = quien prueba elige el chat.
  minimo: 50,
  maximo: 250,
  anticipo: 0.30,
  descuentoEntreSemana: 0.10, // Lunes a jueves
  eventos: ["XV años", "Boda", "Bautizo", "Cumpleaños", "Graduación", "Evento de empresa"],
  paquetes: [
    { id: "esencial", nombre: "Esencial", precio: 290, para: "Tú llevas la comida",
      incluye: ["Salón por 6 horas", "Mesas, sillas y mantelería", "Meseros", "Estacionamiento"] },
    { id: "clasico", nombre: "Clásico", precio: 480, para: "El salón pone la comida y la música",
      incluye: ["Todo lo del Esencial", "Banquete de 3 tiempos", "Refrescos y hielo", "DJ y luces"] },
    { id: "completo", nombre: "Completo", precio: 640, para: "Llegas solo a festejar",
      incluye: ["Todo lo del Clásico", "Pastel y mesa de dulces", "Centros de mesa", "Una hora más de fiesta"] }
  ],
  extras: [
    { id: "foto", nombre: "Foto y video", precio: 6500 },
    { id: "hora", nombre: "Hora extra", precio: 2500 },
    { id: "cabina", nombre: "Cabina de fotos", precio: 3200 },
    { id: "infantil", nombre: "Inflable y animación", precio: 2800 }
  ],
  // Fechas ya apartadas, en formato "2027-02-14".
  ocupadas: [],
  // Solo para la muestra: marca algunos fines de semana como apartados. En un sitio real va en false.
  ocupadasDeEjemplo: true
};
