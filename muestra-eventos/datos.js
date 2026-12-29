// Aquí se cambia lo principal de cada organizador. Precios en pesos mexicanos.
// El organizador, los eventos, los precios y las fechas de esta muestra son ficticios.
const EVENTOS = {
  nombre: "Campo Lucero",
  // Con lada de país y sin espacios: "5215512345678". Vacío = quien prueba elige el chat.
  whatsapp: "",
  // Enlace a la boletera. Vacío = la muestra explica qué haría el botón.
  boletos: "",
  maxPersonas: 12,
  // "sabados: 3" calcula el tercer sábado a partir de hoy, para que la muestra nunca caduque.
  // En una página real se pone la fecha: fecha: "2027-02-13".
  eventos: [
    { id: "cine", nombre: "Cine bajo las estrellas", corto: "Cine", sabados: 3, precio: 420,
      texto: "Dos películas en pantalla gigante, fogata y espacio para tu casa de campaña.",
      incluye: ["Dos películas", "Espacio para acampar", "Fogata y música en vivo", "Estacionamiento"],
      programa: [["15:00", "Entrada y campamento"], ["18:00", "Música en vivo"], ["19:30", "Primera película"], ["22:00", "Fogata y segunda película"]] },
    { id: "terror", nombre: "Noche de terror", corto: "Terror", sabados: 6, precio: 480,
      texto: "Cuatro estaciones de miedo, danza de fuego y concurso de disfraces.",
      incluye: ["Cuatro estaciones de miedo", "Danza de fuego", "Concurso de disfraces", "Espacio para acampar"],
      programa: [["16:00", "Entrada y campamento"], ["19:00", "Danza de fuego"], ["20:00", "Estaciones de miedo"], ["23:00", "Concurso de disfraces"]] },
    { id: "globos", nombre: "Festival de globos", corto: "Globos", sabados: 9, precio: 390,
      texto: "Globos iluminados al anochecer, música y antojitos para toda la familia.",
      incluye: ["Exhibición de globos", "Taller de papalotes", "Música en vivo", "Estacionamiento"],
      programa: [["14:00", "Entrada y taller de papalotes"], ["17:00", "Música en vivo"], ["18:30", "Globos iluminados"], ["21:00", "Cierre"]] },
    { id: "estrellas", nombre: "Noche de telescopios", corto: "Telescopios", sabados: 13, precio: 350,
      texto: "Observa la Luna y los planetas con guía, chocolate caliente y campamento.",
      incluye: ["Observación con guía", "Chocolate caliente", "Fogata", "Espacio para acampar"],
      programa: [["17:00", "Entrada y campamento"], ["19:00", "Plática para empezar"], ["20:00", "Observación con telescopios"], ["22:30", "Fogata"]] }
  ],
  extras: [
    { id: "casa", nombre: "Casa de campaña para dos", precio: 350 },
    { id: "lena", nombre: "Paquete de leña y bombones", precio: 130 },
    { id: "desayuno", nombre: "Desayuno del domingo", precio: 120, porPersona: true }
  ]
};
