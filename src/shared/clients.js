// Resultados de los negocios con los que trabajamos en Meta Ads (Facebook e Instagram) y Google Ads.
// Google Ads: informes de campaña 1/07/2026 al 19/12/2026. Conversión = cliente potencial (redondeado).
// Logo opcional por cliente: campo `logo` con el archivo en /public/imagenes/clientes/.
// Fuente: informes exportados del Administrador de anuncios de cada cuenta, 1/07/2026 al 19/12/2026
// (Don Esteban hasta el 18/12). Se suman todas las campañas con inversión del período.
// "Consultas" = mensajes iniciados + formularios completados + llamadas. Para actualizar, editar solo este archivo.
export const CLIENTS_PERIOD = 'Meta Ads y Google Ads · julio a diciembre 2026';

export const CLIENTS = [
  {
    name: 'Salud Odontológica Integral', sector: 'Odontología · Córdoba', dental: true,
    main: { value: '2.118', label: 'consultas de pacientes' },
    stats: [{ value: '1.420', label: 'formularios completados' }, { value: '698', label: 'conversaciones por WhatsApp' }, { value: '$723', label: 'costo promedio por consulta' }, { value: '1.228', label: 'clientes potenciales desde Google ($1.467 c/u)' }],
  },
  {
    name: 'Odontodos', sector: 'Odontología', dental: true,
    main: { value: '675', label: 'consultas de pacientes' },
    stats: [{ value: '578', label: 'formularios completados' }, { value: '97', label: 'conversaciones por WhatsApp' }, { value: '$675', label: 'costo promedio por consulta' }, { value: '622', label: 'clientes potenciales desde Google ($1.111 c/u)' }],
  },
  {
    name: 'Don Jorge Argentina Grill', sector: 'Gastronomía · asado argentino en EE. UU.',
    main: { value: '1.303', label: 'consultas de clientes' },
    stats: [{ value: '825', label: 'formularios completados' }, { value: '400', label: 'conversaciones por mensaje' }, { value: '78', label: 'llamadas desde el anuncio' }, { value: 'USD 1,81', label: 'costo promedio por consulta' }],
  },
  {
    name: 'CP Club Service', sector: 'Tecnología',
    main: { value: '594', label: 'conversaciones por WhatsApp' },
    stats: [{ value: 'USD 1,77', label: 'costo promedio por conversación' }],
  },
  {
    name: 'Don Esteban Sauces USA', sector: 'Gastronomía · e-commerce de salsas y chimichurri',
    main: { value: '26', label: 'ventas en la tienda online' },
    stats: [{ value: '3.510', label: 'visitas a la tienda' }, { value: '175', label: 'productos agregados al carrito' }],
  },
  {
    name: 'Profe Amor por la Biología', sector: 'E-commerce de infoproductos',
    main: { value: '15', label: 'ventas en la tienda online' },
    stats: [{ value: '1.882', label: 'clics hacia la tienda' }, { value: '70', label: 'productos agregados al carrito' }],
  },
  {
    name: 'Librería Patán', sector: 'Imprenta y librería escolar · Rosario',
    main: { value: '5.596', label: 'clientes potenciales desde Google' },
    stats: [{ value: '36%', label: 'de los clics se convirtió en cliente potencial' }, { value: '$101', label: 'costo por cliente potencial' }],
  },
  {
    name: 'IMW', sector: 'Industria y agro · actuadores eléctricos lineales',
    main: { value: '159', label: 'clientes potenciales desde Google' },
    stats: [{ value: '19%', label: 'de los clics se convirtió en cliente potencial' }, { value: '840', label: 'clics de búsquedas específicas' }],
  },
];

/** Consultas sumando todas las cuentas: mensajes, formularios y llamadas. */
export const CLIENTS_TOTAL_CONTACTS = '4.690';
/** Ventas online sumando las tiendas. */
export const CLIENTS_TOTAL_SALES = '41';
/** Clientes potenciales en Google Ads sumando todas las cuentas. */
export const CLIENTS_TOTAL_GOOGLE = '7.605';
