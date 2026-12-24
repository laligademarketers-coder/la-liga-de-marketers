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
import GuidePage from './pages/GuidePage';
import { GUIDE, GUIDE_PATH } from './pages/guide-content';
import BlogPage from './pages/BlogPage';
import PostPage from './pages/PostPage';
import { BLOG, BLOG_PATH, ENTRIES, POSTS } from './pages/blog-content';
import { SITE_URL, AGENCY_PATH, DENTAL_PATH, RUBIK_PATH } from './shared/phases';

const ORG_ID = `${SITE_URL}/#empresa`;
const CITY = { '@type': 'City', name: 'Córdoba', containedInPlace: { '@type': 'Country', name: 'Argentina' } };
const questions = faqs => faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }));

/** Página de una nota del blog, con sus datos para Google. */
const postPage = (p, render) => ({
  path: p.path,
  render,
  title: p.seoTitle,
  description: p.description,
  image: p.image,
  imageAlt: p.headline || p.question,
  priority: '0.8',
  updated: p.updated,
  schema: [
    {
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}${p.path}#nota`,
      headline: p.headline || p.seoTitle,
      description: p.description,
      image: SITE_URL + p.image,
      datePublished: p.published,
      dateModified: p.updated,
      inLanguage: 'es-AR',
      isPartOf: { '@id': `${SITE_URL}${BLOG_PATH}#blog` },
      author: ['Lucas', 'Mariel'].map(name => ({ '@type': 'Person', name, url: SITE_URL + AGENCY_PATH, worksFor: { '@id': ORG_ID } })),
      publisher: { '@id': ORG_ID },
    },
    { '@type': 'FAQPage', '@id': `${SITE_URL}${p.path}#faq`, mainEntity: questions(p.faqs) },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + BLOG_PATH },
        { '@type': 'ListItem', position: 3, name: p.question, item: SITE_URL + p.path },
      ],
    },
  ],
});

// Una palabra clave principal por página, para que no compitan entre ellas:
//   /                                       agencia de marketing Córdoba (y la marca)
//   /agencia-de-marketing-digital-cordoba   agencia de marketing digital Córdoba
//   /servicios                              servicios de marketing digital, precios
//   /marketing-odontologico-cordoba         marketing odontológico, marketing para odontólogos
//   /metodo-rubik                           diagnóstico de marketing digital
//   /blog                                   blog de marketing para negocios
//   /blog/cuanto-cobra-...                  cuánto cobra una agencia de marketing digital en Argentina
//   /blog/por-que-me-preguntan-...          me preguntan el precio y no compran
//   /blog/google-ads-o-meta-ads             Google Ads o Meta Ads
//   /blog/como-aparecer-en-google-maps      cómo aparecer en Google Maps
// `updated`: fecha del último cambio de contenido de la página (va al sitemap). Actualizarla al editar.
const BASE_PAGES = [
  {
    path: '/',
    render: () => <HomePage />,
    title: `La Liga de Marketers | ${HOME.seoTitle}`,
    description: HOME.description,
    priority: '1.0',
    updated: '2026-12-22',
    schema: [
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: questions(HOME.faqs),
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
    description: 'Marketing para odontólogos y clínicas dentales en Córdoba: más pacientes particulares con Google Ads, Meta Ads y WhatsApp. Diagnóstico sin costo.',
    priority: '0.9',
    updated: '2026-12-22',
    schema: [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${DENTAL_PATH}#servicio`,
        name: 'Marketing odontológico',
        serviceType: 'Marketing para clínicas dentales',
        url: SITE_URL + DENTAL_PATH,
        provider: { '@id': ORG_ID },
        areaServed: CITY,
        audience: { '@type': 'BusinessAudience', name: 'Clínicas y consultorios dentales' },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${DENTAL_PATH}#faq`,
        mainEntity: questions(DENTAL_FAQS),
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
    updated: '2026-12-22',
    schema: [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${AGENCY_PATH}#servicio`,
        name: 'Agencia de marketing digital',
        serviceType: 'Marketing digital para negocios',
        description: AGENCY.description,
        url: SITE_URL + AGENCY_PATH,
        provider: { '@id': ORG_ID },
        areaServed: CITY,
        audience: { '@type': 'BusinessAudience', name: 'Pymes, comercios y profesionales' },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${AGENCY_PATH}#faq`,
        mainEntity: questions(AGENCY.faqs),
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
    updated: '2026-12-22',
    schema: [
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${SERVICES_PATH}#faq`,
        mainEntity: questions(SERVICES_FAQS),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}${SERVICES_PATH}#servicios`,
        name: 'Servicios de marketing digital',
        itemListElement: SERVICES.catalog.items.map((x, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'Service', name: x.title, description: x.text, provider: { '@id': ORG_ID }, areaServed: CITY },
        })),
      },
      {
        // las 3 fases con su precio (los mismos que se ven en la página)
        '@type': 'OfferCatalog',
        '@id': `${SITE_URL}${SERVICES_PATH}#precios`,
        name: 'Planes de marketing digital',
        itemListElement: SERVICES.plans.items.map(p => {
          const price = Number(p.price.replace(/\D/g, ''));
          return {
            '@type': 'Offer', name: p.title, price, priceCurrency: 'ARS', offeredBy: { '@id': ORG_ID },
            priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'ARS', unitCode: 'MON', unitText: 'mes' },
            itemOffered: { '@type': 'Service', name: p.title, description: p.text, provider: { '@id': ORG_ID }, areaServed: CITY },
          };
        }),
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
    // el diagnóstico interactivo: 28 preguntas, cubo 3D y plan por capas
    path: RUBIK_PATH,
    render: () => <RubikPage />,
    title: `${RUBIK.seoTitle} | Método Rubik`,
    description: RUBIK.description,
    image: '/imagenes/compartir-metodo-rubik.jpg',
    imageAlt: 'Método Rubik: ¿en qué capa está hoy tu negocio?',
    priority: '0.8',
    updated: '2026-12-22',
    schema: [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}${RUBIK_PATH}#diagnostico`,
        name: 'Método Rubik',
        description: RUBIK.description,
        url: SITE_URL + RUBIK_PATH,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-AR',
        provider: { '@id': ORG_ID },
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'ARS' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Método Rubik', item: SITE_URL + RUBIK_PATH },
        ],
      },
    ],
  },
  {
    // portada del blog: preguntas reales de clientes
    path: BLOG_PATH,
    render: () => <BlogPage />,
    title: `${BLOG.seoTitle} | La Liga de Marketers`,
    description: BLOG.description,
    image: '/imagenes/compartir-blog.jpg',
    imageAlt: 'Blog de La Liga de Marketers: tus preguntas de marketing, respondidas',
    priority: '0.7',
    updated: [GUIDE, ...POSTS].map(p => p.updated).sort().at(-1),
    schema: [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}${BLOG_PATH}#blog`,
        name: BLOG.seoTitle,
        description: BLOG.description,
        url: SITE_URL + BLOG_PATH,
        inLanguage: 'es-AR',
        publisher: { '@id': ORG_ID },
        blogPost: ENTRIES.map(e => ({ '@type': 'BlogPosting', '@id': `${SITE_URL}${e.path}#nota`, headline: e.seoTitle, url: SITE_URL + e.path })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + BLOG_PATH },
        ],
      },
    ],
  },
  postPage({ ...GUIDE, path: GUIDE_PATH, question: 'Cuánto cobra una agencia', image: '/imagenes/compartir-guia-precios.jpg' }, () => <GuidePage />),
  ...POSTS.map(p => postPage(p, () => <PostPage post={p} />)),
];

// Cada página se presenta a sí misma y se conecta con el sitio, la empresa y su tema principal.
export const PAGES = BASE_PAGES.map(page => {
  const url = SITE_URL + page.path;
  const crumbs = page.schema.find(n => n['@type'] === 'BreadcrumbList');
  const main = page.schema.find(n => ['Service', 'OfferCatalog', 'WebApplication', 'BlogPosting', 'Blog'].includes(n['@type']));
  if (crumbs) crumbs['@id'] = `${url}#ruta`;
  return {
    ...page,
    schema: [
      {
        '@type': 'WebPage',
        '@id': `${url}#pagina`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'es-AR',
        dateModified: page.updated,
        isPartOf: { '@id': `${SITE_URL}/#web` },
        about: { '@id': ORG_ID },
        primaryImageOfPage: SITE_URL + (page.image || '/imagenes/compartir-general.jpg'),
        ...(crumbs && { breadcrumb: { '@id': crumbs['@id'] } }),
        ...(main && { mainEntity: { '@id': main['@id'] } }),
      },
      ...page.schema,
    ],
  };
});

export const normalizePath = path => (path.replace(/\/+$/, '') || '/');
export const findPage = path => PAGES.find(p => p.path === normalizePath(path));
