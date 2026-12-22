// Registro de páginas: lo usan el cliente (main.jsx), el prerender (entry-server + scripts/prerender.mjs)
// y el sitemap. Para sumar una página: agregarla acá con su componente y sus metadatos.
import React from 'react';
import HomePage from './pages/HomePage';
import DentalPage from './pages/DentalPage';
import { HOME } from './pages/home-content';
import { DENTAL_FAQS } from './pages/dental-content';
import AgencyPage from './pages/AgencyPage';
import { AGENCY } from './pages/agency-content';
import ServicesPage from './pages/ServicesPage';
import { SERVICES, SERVICES_FAQS, SERVICES_PATH } from './pages/services-content';
import RubikPage from './pages/RubikPage';
import { RUBIK } from './pages/rubik-content';
import { SITE_URL, AGENCY_PATH, DENTAL_PATH, RUBIK_PATH } from './shared/phases';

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
    image: '/imagenes/compartir-clinicas-dentales.jpg',
    imageAlt: 'Marketing odontológico en Córdoba: más pacientes particulares para tu clínica',
    description: 'Marketing para clínicas dentales en Córdoba: más pacientes particulares con Google Ads, Meta Ads, web y WhatsApp. Diagnóstico de tu clínica sin costo.',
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
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${DENTAL_PATH}#faq`,
        mainEntity: DENTAL_FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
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
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${SERVICES_PATH}#faq`,
        mainEntity: SERVICES_FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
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
    // el diagnóstico interactivo: 18 preguntas, cubo 3D y plan por capas
    path: RUBIK_PATH,
    render: () => <RubikPage />,
    title: `${RUBIK.seoTitle} | Método Rubik`,
    description: RUBIK.description,
    image: '/imagenes/compartir-metodo-rubik.jpg',
    imageAlt: 'Método Rubik: ¿en qué capa está hoy tu negocio?',
    priority: '0.8',
    schema: [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Método Rubik', item: SITE_URL + RUBIK_PATH },
        ],
      },
    ],
  },
];

export const normalizePath = path => (path.replace(/\/+$/, '') || '/');
export const findPage = path => PAGES.find(p => p.path === normalizePath(path));
