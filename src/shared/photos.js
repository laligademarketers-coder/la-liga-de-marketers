// Fotos reales del equipo y de clientes. Mientras ready sea false se muestra un espacio reservado.
// Con video: subir el mp4 a public/imagenes/videos/ y poner video: 'archivo.mp4' (file pasa a ser la imagen de portada, en esa misma carpeta).
// Para cargar una: subir el archivo a public/imagenes/fotos/ con ese nombre (jpg o webp, 1600 px de ancho) y poner ready: true.
export const PHOTOS = {
  fundadores: { file: 'fundadores-2.webp', alt: 'Lucas y Mariel, fundadores de La Liga de Marketers', hint: 'Lucas y Mariel', ready: true, position: 'center 28%' },
  // Sección 'Nos gusta resolver problemas': los dos frente a la compu
  fundadoresTrabajo: { file: 'fundadores-laptop.webp', alt: 'Lucas y Mariel revisando resultados en la computadora', hint: 'Lucas y Mariel trabajando', ready: true, position: '55% 45%' },
  // Cierre de la home: los dos de pie, Lucas con la tablet
  fundadoresTablet: { file: 'fundadores-tablet.webp', alt: 'Lucas y Mariel, fundadores de La Liga de Marketers', hint: 'Lucas y Mariel', ready: true, position: 'center 30%' },
  // Hero: la misma foto con zoom a la cintura (encuadre en bento.css, .bx-photo-zoom)
  fundadoresHero: { file: 'fundadores-2.webp', alt: 'Lucas y Mariel, fundadores de La Liga de Marketers', hint: 'Lucas y Mariel', ready: true, zoom: true },
  reunion: { file: 'reunion-cliente.webp', video: 'reunion-cliente.mp4', alt: 'Lucas en una reunión con un odontólogo cliente, en su consultorio', hint: 'Reunión con un cliente', ready: true, position: '0% 38%' },
  trabajo: { file: 'mariel-capacitacion.webp', alt: 'Mariel en una capacitación de marca para un cliente', hint: 'Armando campañas', ready: true, position: '68% 38%' },
  clinica: { file: 'clinica-cliente.webp', video: 'clinica-cliente.mp4', alt: 'Lucas en una reunión con la dueña de una clínica dental cliente', hint: 'Clínica de un cliente', ready: true, position: '50% 45%' },
  grabacion: { file: 'grabacion-contenido.jpg', alt: 'Grabación de contenido para redes', hint: 'Grabación de contenido', ready: false },
};
