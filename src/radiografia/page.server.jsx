import React, { Suspense } from 'react';
import Radiografia from './Radiografia';
import './radiografia.css';

// Versión del prerender: la página entra completa al HTML. Mismo Suspense que page.jsx para que la hidratación coincida.
export default function RadiografiaPage() {
  return <Suspense fallback={null}><Radiografia /></Suspense>;
}
