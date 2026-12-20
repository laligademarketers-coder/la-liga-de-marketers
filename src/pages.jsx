// Registro de páginas: lo usan el cliente (main.jsx), el prerender (entry-server + scripts/prerender.mjs)
// y el sitemap. Para sumar una página: agregarla acá con su componente y sus metadatos.
import React from 'react';
import HomePage from './pages/HomePage';
import DentalPage from './pages/DentalPage';
import { HOME } from './pages/home-content';
import PhasePage from './pages/PhasePage';
import AgencyPage from './pages/AgencyPage';
import { AGENCY } from './pages/agency-content';
import ServicesPage from './pages/ServicesPage';
import { SERVICES, SERVICES_PATH } from './pages/services-content';
import Radiografia from './radiografia/Radiografia';
import { PHASES, SITE_URL, AGENCY_PATH, DENTAL_PATH } from './shared/phases';
import { PHASE_CONTENT } from './pages/phase-content';

const ORG_ID = `${SITE_URL}/#empresa`;

export const PAGES = [
  {
    path: '/',
    render: () => <HomePage />,
    title: `${HOME.seoTitle} | La Liga de Marketers`,
    description: HOME.description,
    priority: '1.0',
    schema: [
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: HOME.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  },
  {
    // la especialidad: antes era la home
    path: DENTAL_PATH,
    render: () => <DentalPage />,
    title: 'Marketing odontológico en Córdoba | La Liga de Marketers',
    description: 'Marketing para clínicas y consultorios dentales en Córdoba, en 3 fases: preparamos tu clínica, instalamos el sistema de captación de pacientes y fortalecemos tus redes. Radiografía de tu clínica sin costo.',
    priority: '0.9',
    schema: [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${DENTAL_PATH}#servicio`,
        name: 'Marketing odontológico',
        serviceType: 'Marketing para clínicas dentales',
        url: SITE_URL + DENTAL_PATH,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'City', name: 'Córdoba' },
        audience: { '@type': 'BusinessAudience', name: 'Clínicas y consultorios dentales' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Marketing odontológico', item: SITE_URL + DENTAL_PATH },
        ],
      },
    ],
  },
  ...PHASES.map(p => {
    const c = PHASE_CONTENT[p.n];
    const url = SITE_URL + p.path;
    return {
      path: p.path,
      render: () => <PhasePage n={p.n} />,
      title: `${c.seoTitle} | La Liga de Marketers`,
      description: c.description,
      priority: '0.9',
      schema: [
        {
          '@type': 'Service',
          '@id': `${url}#servicio`,
          name: `Fase ${p.n} · ${p.title}`,
          serviceType: p.title,
          description: c.description,
          url,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'City', name: 'Córdoba' },
          audience: { '@type': 'BusinessAudience', name: 'Clínicas y consultorios dentales' },
        },
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: c.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: `Fase ${p.n} · ${p.name}`, item: url },
          ],
        },
      ],
    };
  }),
  {
    // la agencia para cualquier negocio: apunta a "agencia de marketing digital Córdoba" y "marketing para negocios"
    path: AGENCY_PATH,
    render: () => <AgencyPage />,
    title: `${AGENCY.seoTitle} | La Liga de Marketers`,
    description: AGENCY.description,
    priority: '0.9',
    schema: [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${AGENCY_PATH}#servicio`,
        name: 'Agencia de marketing digital',
        serviceType: 'Marketing digital para negocios',
        description: AGENCY.description,
        url: SITE_URL + AGENCY_PATH,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'City', name: 'Córdoba' },
        audience: { '@type': 'BusinessAudience', name: 'Pymes, comercios y profesionales' },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${AGENCY_PATH}#faq`,
        mainEntity: AGENCY.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Agencia de marketing digital', item: SITE_URL + AGENCY_PATH },
        ],
      },
    ],
  },
  {
    // servicios para cualquier negocio: el catálogo y las 3 fases
    path: SERVICES_PATH,
    render: () => <ServicesPage />,
    title: `${SERVICES.seoTitle} | La Liga de Marketers`,
    description: SERVICES.description,
    priority: '0.9',
    schema: [
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}${SERVICES_PATH}#servicios`,
        name: 'Servicios de marketing digital',
        itemListElement: SERVICES.catalog.items.map((x, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'Service', name: x.title, description: x.text, provider: { '@id': ORG_ID }, areaServed: { '@type': 'City', name: 'Córdoba' } },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: SITE_URL + SERVICES_PATH },
        ],
      },
    ],
  },
  {
    // diagnóstico que hace la clínica sola o en vivo con nosotros; decide por qué fase arranca
    path: '/radiografia',
    render: () => <Radiografia />,
    title: 'Diagnóstico de marketing gratis para clínicas dentales | La Liga de Marketers',
    description: 'Radiografía de tu clínica dental: 20 preguntas sobre organización, recepción, presencia digital y captación. En 10 minutos sabés en qué fase está tu clínica y qué conviene hacer primero.',
    priority: '0.8',
  },
];

export const normalizePath = path => (path.replace(/\/+$/, '') || '/');
export const findPage = path => PAGES.find(p => p.path === normalizePath(path));
