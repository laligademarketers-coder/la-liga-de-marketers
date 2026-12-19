// Resultados de los negocios con los que trabajamos en Meta Ads (Facebook e Instagram) y Google Ads.
// Google Ads: informes de campaña 1/07/2026 al 19/12/2026, conversiones redondeadas.
// Fuente: informes exportados del Administrador de anuncios de cada cuenta, 1/07/2026 al 19/12/2026
// (Don Esteban hasta el 18/12). Se suman todas las campañas con inversión del período.
// "Consultas" = mensajes iniciados + formularios completados + llamadas. Para actualizar, editar solo este archivo.
export const CLIENTS_PERIOD = 'Meta Ads y Google Ads · julio a diciembre 2026';

export const CLIENTS = [
  {
    name: 'Salud Odontológica Integral', sector: 'Clínica dental · Córdoba', dental: true,
    main: { value: '2.118', label: 'consultas de pacientes' },
    stats: [{ value: '1.420', label: 'formularios completados' }, { value: '698', label: 'conversaciones por WhatsApp' }, { value: '$723', label: 'costo promedio por consulta' }, { value: '1.228', label: 'conversiones en Google Ads ($1.467 c/u)' }],
  },
  {
    name: 'Odontodos', sector: 'Consultorio dental', dental: true,
    main: { value: '675', label: 'consultas de pacientes' },
    stats: [{ value: '578', label: 'formularios completados' }, { value: '97', label: 'conversaciones por WhatsApp' }, { value: '$675', label: 'costo promedio por consulta' }, { value: '622', label: 'conversiones en Google Ads ($1.111 c/u)' }],
  },
  {
    name: 'Don Jorge Argentina Grill', sector: 'Restaurante y catering',
    main: { value: '1.303', label: 'consultas de clientes' },
    stats: [{ value: '825', label: 'formularios completados' }, { value: '400', label: 'conversaciones por mensaje' }, { value: '78', label: 'llamadas desde el anuncio' }, { value: 'USD 1,81', label: 'costo promedio por consulta' }],
  },
  {
    name: 'CP Club Service', sector: 'Tecnología',
    main: { value: '594', label: 'conversaciones por WhatsApp' },
    stats: [{ value: 'USD 1,77', label: 'costo promedio por conversación' }],
  },
  {
    name: 'Don Esteban Sauces USA', sector: 'Tienda online · Estados Unidos',
    main: { value: '26', label: 'ventas en la tienda online' },
    stats: [{ value: '3.510', label: 'visitas a la tienda' }, { value: '175', label: 'productos agregados al carrito' }],
  },
  {
    name: 'Profe Amor por la Biología', sector: 'Material educativo · tienda online',
    main: { value: '15', label: 'ventas en la tienda online' },
    stats: [{ value: '1.882', label: 'clics hacia la tienda' }, { value: '70', label: 'productos agregados al carrito' }],
  },
  {
    name: 'Librería Patán', sector: 'Librería · Rosario',
    main: { value: '5.596', label: 'conversiones desde la búsqueda de Google' },
    stats: [{ value: '36%', label: 'de los clics terminó en conversión' }, { value: '$101', label: 'costo por conversión' }],
  },
  {
    name: 'IMW', sector: 'Industria · actuadores',
    main: { value: '159', label: 'conversiones desde la búsqueda de Google' },
    stats: [{ value: '19%', label: 'de los clics terminó en conversión' }, { value: '840', label: 'clics de búsquedas específicas' }],
  },
];

/** Consultas sumando todas las cuentas: mensajes, formularios y llamadas. */
export const CLIENTS_TOTAL_CONTACTS = '4.690';
/** Ventas online sumando las tiendas. */
export const CLIENTS_TOTAL_SALES = '41';
/** Conversiones en Google Ads sumando todas las cuentas. */
export const CLIENTS_TOTAL_GOOGLE = '7.605';
