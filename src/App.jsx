import React, { useState, useEffect, useCallback } from 'react';
import {
  X, Calendar, ArrowRight, Menu, Instagram, Linkedin,
  Building2, HardHat, Hammer, Wrench, ShieldCheck, PhoneCall, CheckCircle, Truck,
  Zap, ArrowLeft, Users, Target, Award, ChevronLeft, ChevronRight, ImageIcon, Paintbrush, Home, Moon, Sun
} from 'lucide-react';

// ===== TÍTULO DE LA PESTAÑA =====
document.title = 'PSCYS';

// ===== WHATSAPP =====
const WA_URL = "https://wa.me/528261017250?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20una%20cotizaci%C3%B3n%20de%20un%20proyecto";

// ===== LOGO SVG PSCYS =====
const PSCYSLogo = ({ size = 'md' }) => {
  const scale = size === 'sm' ? 0.7 : size === 'lg' ? 1.3 : 1;
  return (
    <svg width={Math.round(160 * scale)} height={Math.round(48 * scale)} viewBox="0 0 160 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="46" height="46" rx="2" stroke="#4DD9C0" strokeWidth="2" fill="#0f1f35"/>
      <rect x="12" y="26" width="9" height="14" rx="1" fill="white"/>
      <rect x="25" y="16" width="9" height="24" rx="1" fill="white"/>
      <text x="56" y="22" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="700" fontSize="18" letterSpacing="4" fill="#4DD9C0">PSCYS</text>
      <text x="56" y="34" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="400" fontSize="7" letterSpacing="1" fill="#94a3b8">PUENTE SEPULVEDA CONSTRUCCION</text>
      <text x="56" y="43" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="400" fontSize="7" letterSpacing="1" fill="#94a3b8">Y SERVICIOS S.A DE C.V</text>
    </svg>
  );
};

// ===== ICONO WHATSAPP =====
const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// ===== GALERÍA DE IMÁGENES POR SERVICIO =====
//
// COMO USAR TUS PROPIAS FOTOS:
// 1) Coloca tus fotos en  public/imagenes/<id-del-servicio>/
//    Por ejemplo:  public/imagenes/construccion-comercial/foto1.jpg
// 2) Reemplaza las URLs de abajo por las rutas locales que comienzan con "/imagenes/..."
//    (Vite sirve la carpeta public/ desde la raiz, NO uses "/public/imagenes/...")
// 3) Puedes poner las fotos que quieras (3, 5, 10...) — el carrusel se ajusta solo.
//
// Ejemplo con fotos locales:
//   'construccion-comercial': [
//     "/imagenes/construccion-comercial/foto1.jpg",
//     "/imagenes/construccion-comercial/foto2.jpg",
//     "/imagenes/construccion-comercial/foto3.jpg",
//   ],
//
// (Las URLs actuales son fotos de muestra desde Unsplash — sustitúyelas por las tuyas)
const SERVICE_GALLERY = {
  // Construcción comercial: naves industriales, edificios corporativos, obra en grueso
  'construccion-comercial': [
    "/imagenes/construccion-comercial/foto1conc.jpg",
    "/imagenes/construccion-comercial/foto2conc.jpg",
    "/imagenes/construccion-comercial/foto3conc.jpg",
  ],
  // Remodelaciones: trabajos de interior, fachadas, espacios renovados
  'remodelaciones': [
    "/imagenes/remodelaciones/foto1rem.jpeg",
    "/imagenes/remodelaciones/foto2rem.jpeg",
    "/imagenes/remodelaciones/foto3rem.jpg",
  ],
  // Electrificación: subestaciones, líneas de transmisión, alta tensión
  'electrificacion': [
    "/imagenes/electrificacion/foto1elec.jpeg",
    "/imagenes/electrificacion/foto2elec.jpeg",
    "/imagenes/electrificacion/foto3elec.jpeg",
  ],
  // Electrificación subterránea: zanjas, ducterías, tendido de cable
  'electrificacion-subterranea': [
    "/imagenes/electrificacion-subterranea/foto1elecsub.jpeg",
    "/imagenes/electrificacion-subterranea/foto2elecsub.jpeg",
    "/imagenes/electrificacion-subterranea/foto3elecsub.jpeg",
  ],
  // Acabados especializados: pisos epóxicos, pintura industrial, recubrimientos
  'acabados-especializados': [
    "/imagenes/acabados-especializados/foto1acab.jpg",
    "/imagenes/acabados-especializados/foto2acab.jpg",
    "/imagenes/acabados-especializados/foto3acab.webp",
  ],
  'roofing': [
    "/imagenes/roofing/foto1rof.jpeg?v=2",
    "/imagenes/roofing/foto2rof.jpeg?v=2",
    "/imagenes/roofing/foto3rof.jpeg?v=2",
  ],
  // Servicios generales: soldadura, plomería industrial, albañilería
  'servicios-generales': [
    "/imagenes/servicios-generales/foto1sg.jpeg",
    "/imagenes/servicios-generales/foto2sg.jpg",
    "/imagenes/servicios-generales/foto3sg.jpeg",
  ],
  'bacheo-y-terracerias': [
    "/imagenes/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.27.25 PM.jpeg",
    "/imagenes/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.28.39 PM (1).jpeg",
    "/imagenes/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.34.01 PM.jpeg",
  ],
};

// ===== GALERÍA DE PROYECTOS (PORTAFOLIO) =====
// Aquí puedes agregar fotos específicas de los proyectos terminados.
// Guarda las fotos en las carpetas que se crearon en "public/imagenes/proyectos/..."
// Ejemplo: "/imagenes/proyectos/construccion-comercial/proyecto1.jpg"
const PROJECTS_GALLERY = {
  "construccion-comercial": [
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.05.51 PM (2).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.05.51 PM (3).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.05.53 PM (2).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.05.53 PM (4).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.05.53 PM (5).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.05.55 PM (1).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.02 PM (5).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.02 PM (7).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM (1).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM (2).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM (3).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM (4).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM (5).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM (6).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.03 PM.jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.04 PM (1).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.04 PM (2).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.04 PM (3).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.04 PM (4).jpeg",
    "/imagenes/proyectos/construccion-comercial/WhatsApp Image 2026-05-27 at 9.06.04 PM.jpeg"
  ],
  "remodelaciones": [
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.50 PM (5).jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.50 PM.jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.53 PM (1).jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.54 PM (1).jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.54 PM (2).jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.54 PM (3).jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.54 PM (4).jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.54 PM.jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.05.55 PM.jpeg",
    "/imagenes/proyectos/remodelaciones/WhatsApp Image 2026-05-27 at 9.06.04 PM (5).jpeg"
  ],
  "electrificacion": [
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.58 PM (1).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.58 PM (2).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.58 PM (3).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.58 PM (4).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.58 PM (5).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.58 PM.jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (1).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (2).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (3).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (4).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (5).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (6).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM (7).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.05.59 PM.jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.06.00 PM (1).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.06.00 PM (2).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.06.00 PM (3).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.06.00 PM (4).jpeg",
    "/imagenes/proyectos/electrificacion/WhatsApp Image 2026-05-27 at 9.06.00 PM.jpeg"
  ],
  "electrificacion-subterranea": [
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.51 PM (1).jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.51 PM (4).jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.51 PM (5).jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.51 PM.jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.52 PM (1).jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.52 PM (2).jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.52 PM (4).jpeg",
    "/imagenes/proyectos/electrificacion-subterranea/WhatsApp Image 2026-05-27 at 9.05.52 PM.jpeg"
  ],
  "acabados-especializados": [
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.48 PM (2).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.48 PM (3).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.48 PM (4).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.49 PM (1).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.49 PM (3).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.49 PM.jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.50 PM (1).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.50 PM (2).jpeg",
    "/imagenes/proyectos/acabados-especializados/WhatsApp Image 2026-05-27 at 9.05.50 PM (3).jpeg"
  ],
  "roofing": [
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.00 PM (6).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.00 PM (7).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (1).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (2).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (3).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (4).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (5).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (6).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM (7).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.01 PM.jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.02 PM (1).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.02 PM (2).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.02 PM (3).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.02 PM (4).jpeg",
    "/imagenes/proyectos/roofing/WhatsApp Image 2026-05-27 at 9.06.02 PM.jpeg"
  ],
  "servicios-generales": [
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.49 PM (2).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.49 PM (4).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.50 PM (4).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.52 PM (3).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.52 PM (5).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.52 PM (6).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.53 PM (3).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.05.53 PM.jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.06.00 PM (5).jpeg",
    "/imagenes/proyectos/servicios-generales/WhatsApp Image 2026-05-27 at 9.06.02 PM (6).jpeg"
  ],
  "bacheo-y-terracerias": [
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.27.25 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.27.45 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.28.39 PM (1).jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.28.39 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.29.46 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.31.44 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.32.29 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.33.01 PM.jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.34.01 PM (1).jpeg",
    "/imagenes/proyectos/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.34.01 PM.jpeg"
  ]
};

// ===== COMPONENTE LIGHTBOX =====
const Lightbox = ({ images, index, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext, images.length]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(10,22,40,0.95)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Cerrar"
        className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center hover:scale-110 transition-transform z-10"
        style={{ background: 'rgba(15,31,53,0.9)', color: '#4DD9C0' }}
      >
        <X size={22} />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Anterior"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform z-10"
            style={{ background: 'rgba(15,31,53,0.9)', color: '#4DD9C0' }}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Siguiente"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform z-10"
            style={{ background: 'rgba(15,31,53,0.9)', color: '#4DD9C0' }}
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      <img
        key={index}
        src={images[index]}
        alt={`foto ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
      />

      {images.length > 1 && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded text-sm font-bold"
          style={{ background: 'rgba(15,31,53,0.9)', color: '#4DD9C0' }}
        >
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  );
};

// ===== COMPONENTE CARRUSEL =====
const Carousel = ({ serviceId, images: propImages }) => {
  const images = propImages || SERVICE_GALLERY[serviceId] || [];
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goTo = useCallback((index) => {
    setFading(true);
    setTimeout(() => { setCurrent(index); setFading(false); }, 220);
  }, []);

  const prev = () => goTo((current - 1 + images.length) % images.length);
  const next = useCallback(() => goTo((current + 1) % images.length), [current, goTo, images.length]);

  useEffect(() => { setCurrent(0); }, [serviceId]);
  useEffect(() => {
    if (images.length <= 1 || lightboxOpen) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [next, images.length, lightboxOpen]);

  if (images.length === 0) {
    return (
      <div className="w-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center gap-3 py-16">
        <ImageIcon size={44} className="text-slate-300" />
        <p className="text-slate-500 text-sm font-medium">Agrega fotos a la galería</p>
      </div>
    );
  }

  return (
    <>
      <div className="relative w-full rounded-xl overflow-hidden shadow-lg" style={{ aspectRatio: '16/9', background: '#0f1f35' }}>
        <img
          key={current}
          src={images[current]}
          alt={`foto ${current + 1}`}
          onClick={() => setLightboxOpen(true)}
          className="w-full h-full object-cover cursor-zoom-in"
          style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.22s ease' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        {images.length > 1 && (
          <>
            <button onClick={prev} aria-label="Anterior" className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform" style={{ background: 'rgba(15,31,53,0.8)', color: '#4DD9C0' }}>
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} aria-label="Siguiente" className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform" style={{ background: 'rgba(15,31,53,0.8)', color: '#4DD9C0' }}>
              <ChevronRight size={20} />
            </button>
          </>
        )}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} className="rounded-full transition-all duration-300" style={{ width: i === current ? 22 : 8, height: 8, background: i === current ? '#4DD9C0' : 'rgba(255,255,255,0.55)' }} />
            ))}
          </div>
        )}
        <div className="absolute top-3 right-3 px-2 py-1 rounded text-xs font-bold" style={{ background: 'rgba(15,31,53,0.8)', color: '#4DD9C0' }}>
          {current + 1} / {images.length}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={images}
          index={current}
          onClose={() => setLightboxOpen(false)}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
};

// ===== DATA DE SERVICIOS =====
const SERVICES = [
  {
    id: 'construccion-comercial',
    icon: <Building2 size={36} />,
    title: "Construcción Comercial",
    shortDesc: "Diseño arquitectónico, locales comerciales y remodelación integral.",
    heroImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    description: "Somos especialistas en el desarrollo de infraestructura comercial e industrial de alto desempeño. Desde la planeación arquitectónica hasta la entrega del proyecto terminado, coordinamos cada etapa con rigor técnico y compromiso total con el cliente.",
    includes: ["Diseño arquitectónico y estructural", "Remodelación y mantenimiento industrial", "Construcción de naves industriales", "Edificios corporativos y de oficinas", "Locales comerciales y plazas", "Supervisión y control de calidad"]
  },
  {
    id: 'remodelaciones',
    icon: <Hammer size={36} />,
    title: "Remodelaciones",
    shortDesc: "Transformamos espacios existentes para optimizar su funcionalidad y estética.",
    heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80",
    description: "Damos nueva vida a tus instalaciones actuales. Ya sea una remodelación parcial o total, nuestro equipo ejecuta cada proyecto con mínima interrupción operativa y máxima calidad en los acabados.",
    includes: ["Diseño y propuesta de remodelación", "Acabados interiores y exteriores", "Remodelación de fachadas", "Adecuaciones de espacios de trabajo"]
  },
  {
    id: 'electrificacion',
    icon: <Zap size={36} />,
    title: "Electrificación",
    shortDesc: "Instalación de sistemas eléctricos en alta tensión, baja tensión y redes subterráneas.",
    heroImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80",
    description: "Ejecutamos proyectos de electrificación integral: desde subestaciones de alta tensión hasta tableros de baja tensión y redes subterráneas. Nuestro personal certificado opera bajo los más estrictos protocolos de seguridad eléctrica y normativa NOM.",
    includes: [
      "Subestaciones eléctricas MT/AT",
      "Líneas de transmisión (instalaciones aéreas y subterráneas)",
      "Alumbrado industrial y comercial",
      "Centro de control (instalación monofásicas y trifásicas)",
      "Sistemas de tierra física y pararrayos",
    ]
  },
  {
    id: 'electrificacion-subterranea',
    icon: <Wrench size={36} />,
    title: "Electrificación Subterránea",
    shortDesc: "Tendido de cables y ducterías subterráneas para distribución eléctrica segura y duradera.",
    heroImage: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=80",
    description: "Realizamos la instalación de redes eléctricas subterráneas con equipos especializados de excavación y tendido. Mayor seguridad, menor impacto visual y mayor durabilidad frente a condiciones climáticas adversas.",
    includes: ["Excavación y preparación de zanja", "Tendido de cable subterráneo MT/BT", "Instalación de ducterías y registros", "Empalmes y terminales subterráneos", "Pruebas de continuidad y aislamiento"]
  },
  {
    id: 'acabados-especializados',
    icon: <Paintbrush size={36} />,
    title: "Acabados Especializados",
    shortDesc: "Recubrimientos, pisos epóxicos, pintura industrial y acabados de alto nivel.",
    heroImage: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=1200&q=80",
    description: "Aplicamos acabados de alta calidad en instalaciones comerciales e industriales. Desde recubrimientos anticorrosivos hasta pisos epóxicos, pintura especializada y diseño de tablaroca, garantizamos durabilidad y estética en cada superficie tratada.",
    includes: ["Diseño de tablaroca", "Pintura industrial anticorrosiva", "Recubrimientos impermeabilizantes", "Pulido y sellado de concreto", "Acabados en muros y fachadas", "Instalación de porcelanato y granito"]
  },
  {
    id: 'roofing',
    icon: <Home size={36} />,
    title: "Roofing",
    shortDesc: "Instalación, reparación e impermeabilización de techos industriales y comerciales.",
    heroImage: "/imagenes/roofing/foto1rof.jpeg?v=2",
    description: "Ofrecemos soluciones completas de roofing para inmuebles industriales y comerciales. Instalamos e impermeabilizamos todo tipo de cubiertas, garantizando protección y durabilidad ante las condiciones climáticas del noreste de México.",
    includes: [
      "Instalación de lámina estructural",
      "Impermeabilización de azoteas y cubiertas",
      "Reparación y rehabilitación de techos",
      "Techos de policarbonato y translúcidos",
      "Canalones y bajantes pluviales",
      "Instalaciones de lámina de plomo para retener filtraciones",
    ]
  },
  {
    id: 'servicios-generales',
    icon: <CheckCircle size={36} />,
    title: "Servicios Generales",
    shortDesc: "Plomería industrial, pintura, acabados especializados y soluciones integrales.",
    heroImage: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=80",
    description: "Complementamos nuestras obras con servicios especializados de instalaciones y acabados. Cuadrillas propias para plomería, pintura y trabajos de acabado de alta calidad.",
    includes: ["Plomería y drenaje industrial", "Pintura y recubrimientos especiales", "Trabajos de soldadura en general", "Cancelería y vidrio templado", "Servicios de construcción ligera", "Trabajos de albañilería en general"]
  },
  {
    id: 'bacheo-y-terracerias',
    icon: <Truck size={36} />,
    title: "Bacheo, Terracerías y Pavimentaciones",
    shortDesc: "Soluciones para nivelación, preparación y pavimentación de superficies.",
    heroImage: "/imagenes/bacheo-y-terracerias/WhatsApp Image 2026-05-29 at 1.28.39 PM (1).jpeg",
    description: "Ofrecemos servicios de bacheo, terracerías y pavimentaciones. Nos encargamos de la preparación del terreno y la aplicación de materiales de alta calidad para garantizar vialidades y superficies seguras, niveladas y duraderas.",
    includes: ["Bacheo asfáltico y de concreto", "Nivelación y compactación de terrenos", "Pavimentación de calles y estacionamientos", "Construcción de terracerías y bases"]
  }
];

// ===== LEER ESTADO DESDE LA URL =====
const getStateFromURL = () => {
  const path = window.location.pathname;
  if (path === '/' || path === '/home') return { page: 'home', service: null };
  if (path === '/nosotros') return { page: 'nosotros', service: null };
  const match = path.match(/^\/servicios\/(.+)$/);
  if (match) return { page: 'service', service: match[1] };
  if (path === '/servicios') return { page: 'home', service: null };
  return { page: 'home', service: null };
};

// ===== APP PRINCIPAL =====
function App() {
  const initial = getStateFromURL();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(initial.page);
  const [currentService, setCurrentService] = useState(initial.service);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const onPop = () => {
      const { page, service } = getStateFromURL();
      setCurrentPage(page);
      setCurrentService(service);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/' || path === '') {
      window.history.replaceState({ page: 'home', service: null }, '', '/');
    }
  }, []);

  const handleNav = (page, hash = '') => {
    setCurrentPage(page);
    setCurrentService(null);
    setIsMenuOpen(false);
    const url = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({ page, service: null }, '', url);
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  };

  const handleServicePage = (serviceId) => {
    setCurrentService(serviceId);
    setCurrentPage('service');
    setIsMenuOpen(false);
    window.history.pushState({ page: 'service', service: serviceId }, '', `/servicios/${serviceId}`);
    window.scrollTo(0, 0);
  };

  const service = SERVICES.find(s => s.id === currentService);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a1628] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">

      {/* ===== NAVBAR ===== */}
      <nav className="bg-[#0f1f35] shadow-md sticky top-0 z-40 border-b border-[#1a3050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 lg:h-24 items-center">
            <div onClick={() => handleNav('home')} className="cursor-pointer flex-shrink-0">
              <PSCYSLogo size="md" />
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-bold text-slate-300 uppercase tracking-wide">
              <button onClick={() => handleNav('home')} className={`hover:text-[#4DD9C0] transition-colors ${currentPage === 'home' && !currentService ? 'text-[#4DD9C0]' : ''}`}>Inicio</button>
              <button onClick={() => handleNav('home', 'servicios')} className="hover:text-[#4DD9C0] transition-colors">Servicios</button>
              <button onClick={() => handleNav('proyectos')} className={`hover:text-[#4DD9C0] transition-colors ${currentPage === 'proyectos' ? 'text-[#4DD9C0]' : ''}`}>Proyectos</button>
              <button onClick={() => handleNav('nosotros')} className={`hover:text-[#4DD9C0] transition-colors ${currentPage === 'nosotros' ? 'text-[#4DD9C0]' : ''}`}>Nosotros</button>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="text-slate-300 hover:text-[#4DD9C0] transition-colors p-2"
                aria-label="Alternar modo oscuro"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <div className="flex flex-col text-right">
                <span className="text-xs text-slate-400 font-bold uppercase">Llámanos hoy</span>
                <span className="text-white font-bold">826 101 7250</span>
              </div>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="bg-[#4DD9C0] text-[#0f1f35] px-6 py-3 rounded-md text-sm font-bold hover:bg-[#3bc4ad] transition-all shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
                <WhatsAppIcon size={16} /> Cotizar Proyecto
              </a>
            </div>
            <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0f1f35]/95 backdrop-blur-md border-t border-b border-[#1a3050] p-6 space-y-3 shadow-2xl flex flex-col items-center">
            <button onClick={() => handleNav('home')} className="w-full text-center text-white text-lg font-medium hover:text-[#4DD9C0] hover:bg-[#1a3050]/50 py-3 rounded-lg transition-all">Inicio</button>
            <button onClick={() => handleNav('home', 'servicios')} className="w-full text-center text-white text-lg font-medium hover:text-[#4DD9C0] hover:bg-[#1a3050]/50 py-3 rounded-lg transition-all">Servicios</button>
            <button onClick={() => handleNav('proyectos')} className="w-full text-center text-white text-lg font-medium hover:text-[#4DD9C0] hover:bg-[#1a3050]/50 py-3 rounded-lg transition-all">Proyectos</button>
            <button onClick={() => handleNav('nosotros')} className="w-full text-center text-white text-lg font-medium hover:text-[#4DD9C0] hover:bg-[#1a3050]/50 py-3 rounded-lg transition-all">Nosotros</button>
            <button onClick={() => setDarkMode(!darkMode)} className="w-full text-center text-white text-lg font-medium hover:text-[#4DD9C0] hover:bg-[#1a3050]/50 py-3 rounded-lg transition-all flex items-center justify-center gap-2">
              {darkMode ? <><Sun size={20} /> Modo Claro</> : <><Moon size={20} /> Modo Oscuro</>}
            </button>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="w-full bg-[#4DD9C0] text-[#0f1f35] font-bold text-lg py-4 rounded-xl mt-4 flex items-center justify-center gap-2 shadow-lg hover:bg-[#3bc4ad] transition-all">
              <WhatsAppIcon size={20} /> Cotizar por WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* ===== HOME ===== */}
      {currentPage === 'home' && (
        <div>
          <main className="relative bg-[#0f1f35] overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4DD9C0] rounded-full mix-blend-multiply filter blur-[120px] opacity-10"></div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-36 relative z-10">
              <div className="max-w-4xl space-y-6 sm:space-y-8">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-sm bg-[#4DD9C0]/10 text-[#4DD9C0] font-bold text-xs sm:text-sm border border-[#4DD9C0]/20 uppercase tracking-widest">
                  <ShieldCheck size={16} /><span>Calidad y Compromiso</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1]">
                  Edificando<br />
                  <span style={{ color: '#4DD9C0' }}>Soluciones.</span>
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed">
                  Especialistas en construcción comercial, electrificación industrial y remodelaciones corporativas en el noreste de México.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="bg-[#4DD9C0] text-[#0f1f35] px-6 sm:px-8 py-3 sm:py-4 rounded-md font-bold hover:bg-[#3bc4ad] transition-all shadow-xl flex items-center justify-center gap-2 text-base sm:text-lg w-full sm:w-fit">
                    <WhatsAppIcon size={20} /> Cotizar Proyecto
                  </a>
                  <button onClick={() => handleNav('nosotros')} className="border border-[#4DD9C0]/30 text-[#4DD9C0] px-6 sm:px-8 py-3 sm:py-4 rounded-md font-bold hover:bg-[#4DD9C0]/10 transition-all flex items-center justify-center gap-2 text-base sm:text-lg w-full sm:w-fit">
                    Conoce PSCYS
                  </button>
                </div>
              </div>
            </div>
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #4DD9C0 0%, #0f1f35 100%)' }}></div>
          </main>

          <section id="servicios" className="bg-slate-50 dark:bg-[#0f1f35] py-16 lg:py-24 border-y border-slate-200 dark:border-[#1a3050] transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 uppercase">Especialidades</h2>
                <div className="h-1 w-20 mx-auto mb-6" style={{ background: '#4DD9C0' }}></div>
                <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">Soluciones integrales de construcción y electrificación adaptadas a la industria moderna.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {SERVICES.map((item) => (
                  <button key={item.id} onClick={() => handleServicePage(item.id)} className="bg-white dark:bg-[#1a3050] p-6 rounded-xl shadow-md border border-slate-100 dark:border-[#243d5c] hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 text-left w-full">
                    <div className="w-14 h-14 bg-[#0f1f35] dark:bg-[#0a1628] rounded-lg flex items-center justify-center text-[#4DD9C0] mb-5 group-hover:bg-[#4DD9C0] group-hover:text-[#0f1f35] transition-all">
                      {item.icon}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-slate-500 dark:text-slate-300 text-sm leading-relaxed mb-4">{item.shortDesc}</p>
                    <span className="font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: '#4DD9C0' }}>
                      Ver más <ArrowRight size={13} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-24 bg-white dark:bg-[#0a1628] transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 uppercase">¿Por qué elegirnos?</h2>
                <div className="h-1 w-16 mb-8" style={{ background: '#4DD9C0' }}></div>
                <div className="space-y-6">
                  {[
                    { title: "Personal Calificado", desc: "Técnicos certificados con experiencia comprobada en proyectos industriales." },
                    { title: "Cumplimiento Estricto", desc: "Entregamos en tiempo y forma, respetando siempre el presupuesto y las especificaciones acordadas." },
                    { title: "Seguridad ante todo", desc: "Operamos bajo los más altos estándares de seguridad industrial y normas NOM vigentes." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 flex-shrink-0" style={{ color: '#4DD9C0' }}><CheckCircle size={22} /></div>
                      <div>
                        <h4 className="font-bold text-lg text-slate-900 dark:text-white">{item.title}</h4>
                        <p className="text-slate-700 dark:text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => handleNav('nosotros')} className="mt-8 font-bold flex items-center gap-2 hover:gap-3 transition-all" style={{ color: '#4DD9C0' }}>
                  Conoce más sobre PSCYS <ArrowRight size={18} />
                </button>
              </div>
              <div className="bg-[#0f1f35] rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full mix-blend-screen filter blur-[60px] opacity-20" style={{ background: '#4DD9C0' }}></div>
                <PSCYSLogo size="sm" />
                <p className="text-slate-400 text-sm mt-6 mb-8 leading-relaxed">
                  Con años de experiencia en el sector construcción e industrial, PSCYS se ha consolidado como un aliado estratégico confiable en el noreste de México.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: "+20", label: "Años" },
                    { val: "+150", label: "Proyectos" },
                    { val: "+300", label: "Colaboradores" },
                    { val: "100%", label: "Compromiso" },
                  ].map((s, i) => (
                    <div key={i} className="bg-[#1a3050] rounded-lg p-4 text-center">
                      <div className="text-2xl font-black" style={{ color: '#4DD9C0' }}>{s.val}</div>
                      <div className="text-xs text-slate-400 uppercase font-bold mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center gap-3 bg-[#25D366] rounded-lg p-4 hover:bg-[#1ebe5a] transition-colors">
                  <WhatsAppIcon size={20} />
                  <div>
                    <p className="text-xs text-green-100 uppercase font-bold">WhatsApp directo</p>
                    <p className="font-bold text-white">826 101 7250</p>
                  </div>
                </a>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===== PÁGINA INDIVIDUAL DE SERVICIO ===== */}
      {currentPage === 'service' && service && (
        <div className="bg-white dark:bg-[#0a1628] transition-colors duration-300">
          <div className="relative h-56 sm:h-64 lg:h-80 overflow-hidden">
            <img src={service.heroImage} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#0f1f35]/65"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 lg:p-12">
              <div className="max-w-7xl mx-auto w-full">
                <button onClick={() => handleNav('home', 'servicios')} className="flex items-center gap-2 font-bold text-sm mb-3 hover:opacity-80 transition-opacity w-fit" style={{ color: '#4DD9C0' }}>
                  <ArrowLeft size={16} /> Volver a Servicios
                </button>
                <div className="inline-flex items-center px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest mb-3 w-fit border" style={{ background: 'rgba(77,217,192,0.15)', borderColor: 'rgba(77,217,192,0.3)', color: '#4DD9C0' }}>
                  Especialidad PSCYS
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white">{service.title}</h1>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-10 sm:space-y-12">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-3 uppercase">Descripción</h2>
                <div className="h-1 w-12 mb-5" style={{ background: '#4DD9C0' }}></div>
                <p className="text-slate-800 dark:text-slate-300 text-base sm:text-lg leading-relaxed">{service.description}</p>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-3 uppercase">Galería</h2>
                <div className="h-1 w-12 mb-5" style={{ background: '#4DD9C0' }}></div>
                <Carousel serviceId={service.id} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-5 uppercase">¿Qué incluye?</h2>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {service.includes.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-50 dark:bg-[#1a3050] p-4 rounded-lg border border-slate-200 dark:border-[#243d5c] transition-colors duration-300">
                      <span style={{ color: '#4DD9C0' }} className="mt-0.5 flex-shrink-0"><CheckCircle size={20} /></span>
                      <span className="text-slate-800 dark:text-slate-200 font-medium text-sm sm:text-base">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Otros servicios PSCYS</h3>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {SERVICES.filter(s => s.id !== service.id).map(s => (
                    <button key={s.id} onClick={() => handleServicePage(s.id)} className="px-3 sm:px-4 py-2 bg-white dark:bg-[#1a3050] border border-slate-300 dark:border-[#243d5c] rounded-lg text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-[#4DD9C0] dark:hover:border-[#4DD9C0] transition-all">
                      {s.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="bg-[#0f1f35] rounded-2xl p-6 sm:p-8 text-white lg:sticky lg:top-28">
                <PSCYSLogo size="sm" />
                <p className="text-slate-400 text-sm mt-4 mb-6 leading-relaxed">
                  Solicita una cotización sin costo. Te respondemos por WhatsApp en menos de 24 horas.
                </p>
                <a
                  href={`https://wa.me/528261017250?text=Hola%2C%20me%20gustar%C3%ADa%20cotizar%20el%20servicio%20de%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full font-bold py-3 rounded-md transition-all flex items-center justify-center gap-2 mb-4 hover:opacity-90 bg-[#25D366] text-white"
                >
                  <WhatsAppIcon size={18} /> Solicitar Cotización
                </a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-[#1a3050] rounded-lg hover:bg-[#243d5c] transition-colors">
                  <PhoneCall size={18} style={{ color: '#4DD9C0' }} />
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">WhatsApp directo</p>
                    <p className="font-bold">826 101 7250</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== NOSOTROS ===== */}
      {currentPage === 'nosotros' && (
        <div className="pb-16 sm:pb-20 bg-white dark:bg-[#0a1628] transition-colors duration-300">
          <div className="bg-[#0f1f35] text-white py-14 sm:py-20 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full mix-blend-screen filter blur-[100px] opacity-10" style={{ background: '#4DD9C0' }}></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="flex flex-col md:flex-row items-start md:items-end gap-6 md:gap-8">
                <PSCYSLogo size="lg" />
                <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                  Más de una década construyendo infraestructura sólida y confiable para empresas del sector industrial y comercial en el noreste de México.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white uppercase">Nuestra Historia</h2>
                <div className="h-1 w-16" style={{ background: '#4DD9C0' }}></div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
                  <span className="font-bold text-slate-900 dark:text-white">Puente Sepúlveda Construcción y Servicios S.A de C.V</span> nació con la firme convicción de que cada proyecto merece el más alto estándar de calidad, precisión técnica y cumplimiento.
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
                  A lo largo de los años hemos ampliado nuestra oferta hacia la electrificación industrial, redes subterráneas y roofing, consolidándonos como un aliado estratégico integral en la región.
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
                  Contamos con un equipo multidisciplinario de ingenieros, arquitectos y técnicos certificados que garantizan excelencia operativa en cada obra.
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-white dark:bg-[#1a3050] p-6 sm:p-8 rounded-xl shadow-xl border border-slate-200 dark:border-[#243d5c] relative transition-colors duration-300">
                  <div className="absolute -right-3 -top-3 w-16 h-16 rounded-lg -z-10" style={{ background: '#0f1f35' }}></div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-3">
                    <Target size={24} style={{ color: '#4DD9C0' }} /> Misión
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                    Proveer soluciones integrales de construcción, electrificación y mantenimiento industrial con los más altos estándares de seguridad, calidad y eficiencia, contribuyendo al desarrollo sostenible de nuestros clientes.
                  </p>
                </div>
                <div className="bg-white dark:bg-[#1a3050] p-6 sm:p-8 rounded-xl shadow-xl border border-slate-200 dark:border-[#243d5c] relative transition-colors duration-300">
                  <div className="absolute -right-3 -bottom-3 w-16 h-16 rounded-lg -z-10" style={{ background: '#4DD9C0' }}></div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-3">
                    <Award size={24} style={{ color: '#4DD9C0' }} /> Visión
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                    Ser reconocidos a nivel nacional como la empresa constructora y de electrificación industrial más confiable del noreste de México, distinguiéndonos por innovación técnica, ética empresarial y compromiso con la seguridad.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white uppercase mb-2">Nuestros Valores</h2>
            <div className="h-1 w-16 mb-8 sm:mb-10" style={{ background: '#4DD9C0' }}></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: <ShieldCheck size={28} />, title: "Seguridad", desc: "La integridad de nuestro equipo y clientes es prioridad absoluta en cada obra." },
                { icon: <CheckCircle size={28} />, title: "Calidad", desc: "Materiales, procesos y mano de obra al más alto nivel en cada proyecto." },
                { icon: <Users size={28} />, title: "Compromiso", desc: "Cumplimos lo que prometemos en tiempo, forma y presupuesto." },
                { icon: <Target size={28} />, title: "Innovación", desc: "Incorporamos las mejores tecnologías constructivas y eléctricas del mercado." },
              ].map((v, i) => (
                <div key={i} className="bg-[#0f1f35] p-6 rounded-xl text-white text-center">
                  <div className="flex justify-center mb-4" style={{ color: '#4DD9C0' }}>{v.icon}</div>
                  <h4 className="font-bold text-lg mb-2">{v.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
            <div className="bg-[#0f1f35] rounded-2xl p-6 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full mix-blend-screen filter blur-[80px] opacity-20" style={{ background: '#4DD9C0' }}></div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 relative z-10 text-center">
                {[
                  { icon: <Calendar size={32} />, val: "+20", label: "Años de Exp." },
                  { icon: <Building2 size={32} />, val: "+150", label: "Obras Listas" },
                  { icon: <Users size={32} />, val: "+300", label: "Colaboradores" },
                  { icon: <Zap size={32} />, val: "+200", label: "Proyectos Eléct." },
                ].map((s, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-center mb-2 sm:mb-3" style={{ color: '#4DD9C0' }}>{s.icon}</div>
                    <div className="text-3xl sm:text-4xl font-black text-white">{s.val}</div>
                    <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== PROYECTOS ===== */}
      {currentPage === 'proyectos' && (
        <div className="pb-16 sm:pb-20 bg-white dark:bg-[#0a1628] transition-colors duration-300">
          <div className="bg-[#0f1f35] text-white py-14 sm:py-20 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full mix-blend-screen filter blur-[100px] opacity-10" style={{ background: '#4DD9C0' }}></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">Nuestros Proyectos</h1>
              <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                Te presentamos algunos de los proyectos que han sobresalido por el diseño, la innovación y la confianza que han depositado nuestros clientes cumpliendo con las expectativas en cada uno de los proyectos que hemos realizado garantizando seguridad, compromiso y satisfacción para la obtención del resultado esperado.
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20 space-y-16">
            {SERVICES.filter(srv => PROJECTS_GALLERY[srv.id] && PROJECTS_GALLERY[srv.id].length > 0).map((srv) => (
              <div key={srv.id}>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2 uppercase">{srv.title}</h2>
                <div className="h-1 w-16 mb-8" style={{ background: '#4DD9C0' }}></div>
                <Carousel images={PROJECTS_GALLERY[srv.id] || []} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#0a1628] text-slate-400 py-12 sm:py-16 border-t border-[#1a3050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10 sm:mb-12">
            <div className="col-span-1 sm:col-span-2">
              <PSCYSLogo size="md" />
              <p className="mt-6 max-w-sm text-sm leading-relaxed">
                Soluciones integrales de construcción, electrificación y mantenimiento para el sector comercial e industrial en el noreste de México.
              </p>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#1ebe5a] transition-colors">
                <WhatsAppIcon size={16} /> Escríbenos por WhatsApp
              </a>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Empresa</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => handleNav('home', 'servicios')} className="hover:text-[#4DD9C0] transition-colors">Servicios</button></li>
                <li><button onClick={() => handleNav('proyectos')} className="hover:text-[#4DD9C0] transition-colors">Proyectos</button></li>
                <li><button onClick={() => handleNav('nosotros')} className="hover:text-[#4DD9C0] transition-colors">Sobre Nosotros</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contacto</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><PhoneCall size={13} /> 826 101 7250</li>
                <li>pscys@outlook.com</li>
                <li>Montemorelos, Nuevo León, México</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#1a3050] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© {new Date().getFullYear()} PSCYS — Puente Sepúlveda Construcción y Servicios S.A de C.V. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#4DD9C0] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-[#4DD9C0] transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== FLOATING WHATSAPP BUTTON ===== */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
        aria-label="Contactar por WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}

export default App;