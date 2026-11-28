import React, { Suspense, lazy } from 'react';
import './radiografia.css';

// En el navegador Astryx viaja en su propio archivo y solo se descarga en /radiografia;
// mientras llega, React conserva el HTML prerenderizado (por eso el Suspense).
// El prerender usa page.server.jsx, que importa la página directo (ver vite.config.js).
const Radiografia = lazy(() => import('./Radiografia'));

export default function RadiografiaPage() {
  return <Suspense fallback={null}><Radiografia /></Suspense>;
}
