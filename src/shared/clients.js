// Resultados de los negocios con los que trabajamos (Meta Ads, últimos 6 meses).
// Fuente: Administrador de anuncios de cada cuenta, 18/06/2026 al 17/12/2026. Para actualizar, editar solo este archivo.
export const CLIENTS_PERIOD = 'Meta Ads · junio a diciembre 2026';

export const CLIENTS = [
  {
    name: 'Salud Odontológica Integral', sector: 'Clínica dental · Córdoba', dental: true,
    main: { value: '693', label: 'conversaciones por WhatsApp' },
    stats: [{ value: '$890', label: 'costo por conversación' }, { value: '89.925', label: 'personas alcanzadas' }],
  },
  {
    name: 'Odontodos', sector: 'Consultorio dental', dental: true,
    main: { value: '96', label: 'conversaciones por WhatsApp' },
    stats: [{ value: '$818', label: 'costo por conversación' }, { value: '11.007', label: 'personas alcanzadas' }],
  },
  {
    name: 'Don Jorge Argentina Grill', sector: 'Restaurante y catering',
    main: { value: '825', label: 'clientes potenciales por formulario' },
    stats: [{ value: 'USD 1,50', label: 'costo por cliente potencial' }, { value: '1.594', label: 'conversaciones por mensaje' }, { value: '78', label: 'llamadas desde el anuncio' }],
  },
  {
    name: 'CP Club Service', sector: 'Tecnología',
    main: { value: '746', label: 'conversaciones por WhatsApp' },
    stats: [{ value: 'USD 1,71', label: 'costo por conversación' }],
  },
  {
    name: 'Don Esteban Sauces USA', sector: 'Tienda online · Estados Unidos',
    main: { value: '26', label: 'ventas en la tienda online' },
    stats: [{ value: 'USD 25,20', label: 'costo por venta' }],
  },
];

/** Total de conversaciones iniciadas (WhatsApp, Messenger e Instagram) sumando todas las cuentas. */
export const CLIENTS_TOTAL_CONVERSATIONS = '3.131';
