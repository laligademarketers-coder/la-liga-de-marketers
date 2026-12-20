// Fotos reales del equipo y de clientes. Mientras ready sea false se muestra un espacio reservado.
// Para cargar una: subir el archivo a public/imagenes/fotos/ con ese nombre (jpg o webp, 1600 px de ancho) y poner ready: true.
export const PHOTOS = {
  fundadores: { file: 'fundadores-2.webp', alt: 'Lucas y Mariel, fundadores de La Liga de Marketers', hint: 'Lucas y Mariel', ready: true, position: 'center 28%' },
  reunion: { file: 'reunion-cliente.jpg', alt: 'Reunión de seguimiento con un cliente', hint: 'Reunión con un cliente', ready: false },
  trabajo: { file: 'equipo-trabajando.jpg', alt: 'El equipo armando campañas', hint: 'Armando campañas', ready: false },
  clinica: { file: 'clinica-cliente.jpg', alt: 'Una clínica dental con la que trabajamos', hint: 'Clínica de un cliente', ready: false },
  grabacion: { file: 'grabacion-contenido.jpg', alt: 'Grabación de contenido para redes', hint: 'Grabación de contenido', ready: false },
};
