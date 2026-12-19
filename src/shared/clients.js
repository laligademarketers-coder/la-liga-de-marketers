// Resultados de los negocios con los que trabajamos en Meta Ads (Facebook e Instagram) y Google Ads.
// Google Ads: informes de campaña 1/07/2026 al 19/12/2026. Conversión = cliente potencial (redondeado).
// Fuente: informes exportados del Administrador de anuncios de cada cuenta, 1/07/2026 al 19/12/2026
// (Don Esteban hasta el 18/12). Se suman todas las campañas con inversión del período.
// "Consultas" = mensajes iniciados + formularios completados + llamadas. Para actualizar, editar solo este archivo.
export const CLIENTS_PERIOD = 'Meta Ads y Google Ads · julio a diciembre 2026';

// Se muestran agrupados por rubro, sin el nombre de cada negocio (decisión de La Liga, 19/12/2026).
// `name` es el título de la tarjeta (el rubro) y `sector` la etiqueta de arriba.
export const CLIENTS = [
  {
    name: 'Odontología', sector: '2 clínicas · Córdoba', dental: true,
    main: { value: '2.793', label: 'consultas de pacientes desde Meta' },
    stats: [{ value: '1.850', label: 'clientes potenciales desde Google' }, { value: '$711', label: 'costo promedio por consulta en Meta' }, { value: '$1.348', label: 'costo promedio por cliente potencial en Google' }],
  },
  {
    name: 'Gastronomía', sector: '2 negocios · Estados Unidos',
    main: { value: '1.303', label: 'consultas para catering y eventos' },
    stats: [{ value: 'USD 1,81', label: 'costo promedio por consulta' }, { value: '26', label: 'ventas online de salsas y chimichurri' }],
  },
  {
    name: 'Imprenta y librería escolar', sector: 'Rosario',
    main: { value: '5.596', label: 'clientes potenciales desde Google' },
    stats: [{ value: '36%', label: 'de los clics se convirtió en cliente potencial' }, { value: '$101', label: 'costo por cliente potencial' }],
  },
  {
    name: 'Industria y agro', sector: 'Actuadores eléctricos lineales',
    main: { value: '159', label: 'clientes potenciales desde Google' },
    stats: [{ value: '19%', label: 'de los clics se convirtió en cliente potencial' }],
  },
  {
    name: 'Tecnología', sector: 'Venta y servicio técnico',
    main: { value: '594', label: 'conversaciones por WhatsApp' },
    stats: [{ value: 'USD 1,77', label: 'costo promedio por conversación' }],
  },
  {
    name: 'E-commerce de infoproductos', sector: 'Educación',
    main: { value: '15', label: 'ventas online en el primer mes de campaña' },
    stats: [{ value: '1.882', label: 'clics hacia la tienda' }, { value: '70', label: 'productos agregados al carrito' }],
  },
];

/** Consultas sumando todas las cuentas: mensajes, formularios y llamadas. */
export const CLIENTS_TOTAL_CONTACTS = '4.690';
/** Ventas online sumando las tiendas. */
export const CLIENTS_TOTAL_SALES = '41';
/** Clientes potenciales en Google Ads sumando todas las cuentas. */
export const CLIENTS_TOTAL_GOOGLE = '7.605';
