import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert, Zap, Radio, Activity, Volume2, Mail, MapPin,
  Cable, Wrench, CircuitBoard, Plug, Magnet,
  Menu, X,
} from 'lucide-react';

const SectionLabel = ({ children }) => (
  <span className="inline-block text-[#FF0000] text-[11px] font-black uppercase tracking-[0.3em] mb-3">
    {children}
  </span>
);

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
  viewport: { once: true },
});

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ampliModal, setAmpliModal] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Productos', href: '#productos' },
    { label: 'Pantallas', href: '#pantallas' },
    { label: 'Instalación', href: '#instalacion' },
    { label: 'Tecnología', href: '#tecnologia' },
  ];

  const cableadoItems = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Cables de Alimentación OFC',
      sub: 'Cobre de oxígeno libre',
      items: ['0 AWG — hasta 5000W', '2 AWG — hasta 3000W', '4 AWG — hasta 1500W', '8 AWG — hasta 750W'],
    },
    {
      icon: <Cable className="w-6 h-6" />,
      title: 'Cables RCA de Señal',
      sub: 'Blindaje doble helicoidal',
      items: ['RCA 2 canales 1m / 3m / 5m', 'RCA 4 canales 3m / 5m', 'RCA subwoofer mono 5m', 'RCA blindado OFC 7m'],
    },
    {
      icon: <CircuitBoard className="w-6 h-6" />,
      title: 'Fusibles & Distribuidores',
      sub: 'Protección certificada',
      items: ['Portafusibles ANL 0-4 AWG', 'Fusibles ANL 80A / 150A / 300A', 'Bloque distribuidor 4 vías', 'Mini ANL inline + soporte'],
    },
    {
      icon: <Plug className="w-6 h-6" />,
      title: 'Kits de Instalación',
      sub: 'Todo incluido',
      items: ['Kit 0 AWG Premium 2000W+', 'Kit 4 AWG Completo 1000W', 'Kit 8 AWG Básico 500W', 'Kit RCA + cables de señal'],
    },
  ];

  const accesoriosItems = [
    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'Terminales & Conectores',
      sub: 'Contacto de precisión',
      items: ['Terminales OFC de compresión', 'Conectores rápidos de altavoz', 'Regletas de distribución 12V', 'Cinta autovulcanizante 3M'],
    },
    {
      icon: <Magnet className="w-6 h-6" />,
      title: 'Aislamiento Acústico',
      sub: 'Espuma & masa limp',
      items: ['Espuma acústica 10mm', 'Masa limp 3mm (maletero)', 'Sellador de cavidades aerosol', 'Panel fonoabsorbente 50x50cm'],
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden font-sans text-[#111111]">

      {/* Gmail flotante */}
      <a
        href="mailto:jbsonic15@gmail.com"
        className="fixed bottom-8 right-8 z-50 bg-[#FF0000] hover:bg-[#cc0000] text-white p-4 rounded-full shadow-[0_0_24px_rgba(255,0,0,0.55)] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      >
        <Mail className="w-7 h-7" />
        <span className="absolute right-full mr-4 bg-gray-900/95 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-gray-700">
          jbsonic15@gmail.com
        </span>
      </a>

      {/* ── NAVBAR ─────────────────────────────────────────────────── */}
      <nav
        className="fixed w-full top-0 z-50 transition-all duration-300"
        style={
          scrolled || mobileMenuOpen
            ? { background: '#1a1a1a', boxShadow: '0 2px 20px rgba(0,0,0,0.5)' }
            : { background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(10px) saturate(180%)', WebkitBackdropFilter: 'blur(10px) saturate(180%)' }
        }
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="select-none" onClick={() => setMobileMenuOpen(false)}>
            <span className="text-2xl font-black tracking-tighter text-white">
              JB<span className="text-[#FF0000]" style={{ textShadow: '0 0 10px rgba(255,0,0,0.35)' }}>SONIC</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/90 hover:text-[#FF0000] text-sm font-bold uppercase tracking-widest transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="mailto:jbsonic15@gmail.com"
            className="hidden md:flex items-center gap-2 px-6 py-2 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#111111] transition-all duration-300 font-bold text-sm"
          >
            <Mail className="w-4 h-4" /> Contacto
          </a>

          <button
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* ── MENÚ MÓVIL ─────────────────────────────────────────────── */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 bg-black/97 flex flex-col items-center justify-center gap-10 md:hidden"
        >
          {navLinks.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-3xl font-black uppercase tracking-widest hover:text-[#FF0000] transition-colors"
            >
              {l.label}
            </motion.a>
          ))}
          <motion.a
            href="mailto:jbsonic15@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: navLinks.length * 0.07 }}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-8 py-4 bg-[#FF0000] text-white font-black text-sm uppercase tracking-widest mt-4"
            style={{ boxShadow: '0 0 30px rgba(255,0,0,0.5)' }}
          >
            <Mail className="w-4 h-4" /> Contacto
          </motion.a>
        </motion.div>
      )}

      {/* ── HERO ── fondo vídeo oscuro, texto blanco (correcto sobre vídeo) */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0">
          <source src="/magnific.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[260px] bg-[#FF0000]/20 blur-[130px] rounded-full z-10 pointer-events-none" />

        <div className="relative z-20 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-black/40 border border-[#FF0000]/50 rounded-full mb-8 backdrop-blur-md"
          >
            <span className="w-2 h-2 bg-[#FF0000] rounded-full animate-pulse" />
            <span className="text-[#FF0000] text-[11px] font-black uppercase tracking-[0.3em]">Sistemas de Audio Car</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-[3.2rem] sm:text-[6rem] md:text-[11rem] font-black leading-none tracking-tighter mb-6 select-none text-white"
          >
            JB<span className="text-[#FF0000]" style={{ textShadow: '0 0 60px rgba(255,0,0,0.9), 0 0 120px rgba(255,0,0,0.45)' }}>SONIC</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
            className="w-48 h-[2px] mx-auto mb-6"
            style={{ background: 'linear-gradient(90deg, transparent, #FF0000, transparent)' }}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="text-base sm:text-xl md:text-2xl font-black uppercase tracking-[0.3em] text-white/90 mb-4"
          >
            Siente el poder. Vive el sonido.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="text-white/60 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Audio de competición. Más que instalaciones, creamos experiencias.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="mailto:jbsonic15@gmail.com"
              className="px-10 py-4 bg-[#FF0000] text-white font-black text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-[#FF0000] transition-all duration-300"
              style={{ boxShadow: '0 0 35px rgba(255,0,0,0.6)' }}
            >
              Contactar Ahora
            </a>
            <a
              href="#productos"
              className="px-10 py-4 border border-white/40 text-white font-black text-sm uppercase tracking-[0.2em] hover:border-[#FF0000] hover:text-[#FF0000] transition-all duration-300 backdrop-blur-sm"
            >
              Ver Productos →
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-white/40 text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10"
            style={{ background: 'linear-gradient(180deg, #FF0000, transparent)' }}
          />
        </motion.div>
      </section>

      {/* ── ARSENAL ─────────────────────────────────────────────────── */}
      <section id="productos" className="py-28 bg-white relative border-t border-[#FF0000]/15">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <SectionLabel>Gama de Producto</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-[#111111]">
              ARSENAL DE <span className="text-[#FF0000]">COMPETICIÓN</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Fabricamos altavoces, subwoofers y amplificadores de competición. Esto es lo que hacemos.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

            {/* Card grande: Línea Hertz SPL Show con foto */}
            <motion.div
              {...fadeUp(0.1)}
              className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.12)] transition-all duration-500 overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/subwoofer.png"
                  alt="Subwoofer Hertz SPL Show"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#FF0000] text-white text-xs font-black uppercase tracking-wider">
                  Hertz SPL Show
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-black mb-2 text-[#111111]">Línea Hertz SPL Show</h3>
                <p className="text-gray-500 mb-7 leading-relaxed text-sm">
                  Subwoofers SPL de alta excursión. Bobinas masivas, conos de ultra-baja masa y motores de potencia extrema para destrozar medidores.
                </p>

                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-3">Modelos disponibles</div>
                <div className="overflow-x-auto -mx-1">
                  <div className="min-w-[280px] space-y-2 px-1">
                    {[
                      { mod: 'SS 8 D2/D4',  size: '8"',  rms: '700 – 800W',   ohm: 'D2 / D4' },
                      { mod: 'SX 250 D.2',  size: '10"', rms: '1200W',         ohm: 'D2'      },
                      { mod: 'SX 300 D.2',  size: '12"', rms: '1500 – 2000W',  ohm: 'D2'      },
                      { mod: 'SX 380 D.2',  size: '15"', rms: '2000 – 2500W',  ohm: 'D2'      },
                      { mod: 'SX 460 D.1',  size: '18"', rms: '2500 – 3000W',  ohm: 'D1'      },
                    ].map((p, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-4 items-center py-2.5 px-3 sm:px-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#FF0000]/30 transition-colors text-xs sm:text-sm"
                      >
                        <span className="font-black text-[#111111]">{p.mod}</span>
                        <span className="text-gray-500 text-center">{p.size}</span>
                        <span className="text-[#FF0000] font-bold text-center">{p.rms} RMS</span>
                        <span className="text-gray-400 text-xs text-right">{p.ohm}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Columna derecha: SQ + Amplificadores */}
            <div className="flex flex-col gap-6">
              <motion.div
                {...fadeUp(0.2)}
                className="flex-1 bg-white p-7 rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_20px_rgba(255,0,0,0.1)] transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="text-[10px] text-[#FF0000] font-black uppercase tracking-widest mb-1">Sound Quality</div>
                    <h3 className="text-xl font-black text-[#111111]">Línea SQ</h3>
                  </div>
                  <Activity className="w-5 h-5 text-[#FF0000] opacity-50 flex-shrink-0" />
                </div>
                <ul className="space-y-2">
                  {[
                    { label: 'Tweeter Dome 25mm — 150W',     img: '/sq-tweeter-dome.png'   },
                    { label: 'Tweeter Bullet 20mm — 100W',   img: '/sq-tweeter-bullet.png' },
                    { label: 'Medio 4" — 200W RMS',          img: '/sq-medio-4.png'        },
                    { label: 'Medio 6" — 300W RMS',          img: '/sq-medio-6.png'        },
                    { label: 'Kit 2 vías 6.5" componentes',  img: '/sq-kit-2vias.png'      },
                    { label: 'Kit 3 vías completo 6.5"',     img: '/sq-kit-3vias.png'      },
                    { label: 'Sub SQ 10" — 500W RMS',        img: '/sq-sub-10.png'         },
                    { label: 'Sub SQ 12" — 800W RMS',        img: '/sq-sub-12.png'         },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-70" />
                      {item.img ? (
                        <button
                          onClick={() => setAmpliModal(item)}
                          className="hover:text-[#FF0000] transition-colors hover:underline underline-offset-2 text-left"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                {...fadeUp(0.3)}
                className="flex-1 bg-white p-7 rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_20px_rgba(255,0,0,0.1)] transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="text-[10px] text-[#FF0000] font-black uppercase tracking-widest mb-1">Clase D & AB</div>
                    <h3 className="text-xl font-black text-[#111111]">Amplificadores</h3>
                  </div>
                  <Zap className="w-5 h-5 text-[#FF0000] opacity-50 flex-shrink-0" />
                </div>
                <ul className="space-y-2">
                  {[
                    { label: 'Mono 500W RMS — Clase D',     img: '/ampli-mono-500w.png'  },
                    { label: 'Mono 1000W RMS — Clase D',    img: '/ampli-mono-1000w.png' },
                    { label: 'Mono 2000W RMS — Clase D',    img: '/ampli-mono-2000w.png' },
                    { label: 'Mono 3500W RMS — Clase D',    img: '/ampli-mono-3500w.png' },
                    { label: '4 canales 4×100W — Clase AB', img: '/ampli-4ch-100w.png'   },
                    { label: '4 canales 4×200W — Clase D',  img: '/ampli-4ch-200w.png'   },
                    { label: '5 canales 4×75W + 1×500W',    img: '/ampli-5ch.png'        },
                  ].map((item, i) => (
                    <li key={i}>
                      <button
                        onClick={() => setAmpliModal(item)}
                        className="flex items-center gap-2.5 text-gray-600 text-sm hover:text-[#FF0000] transition-colors group/btn w-full text-left"
                      >
                        <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-70 group-hover/btn:opacity-100 transition-opacity" />
                        <span className="group-hover/btn:underline underline-offset-2">{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Líneas Kicker + Rockford Fosgate */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

            {/* Card Kicker */}
            <motion.div
              {...fadeUp(0.1)}
              className="bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.12)] transition-all duration-500 overflow-hidden"
            >
              <div className="relative h-24 flex items-center px-8" style={{ background: 'linear-gradient(135deg, #111111 0%, #2a2a2a 100%)' }}>
                <span className="text-3xl font-black tracking-widest text-white uppercase">KICKER</span>
                <span className="ml-auto px-3 py-1 bg-[#FF0000] text-white text-xs font-black uppercase tracking-wider">
                  Competition
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-black mb-1 text-[#111111]">Línea Kicker</h3>
                <p className="text-gray-500 mb-6 leading-relaxed text-sm">
                  Solo-Baric L7S de cono cuadrado para máximo desplazamiento de aire. CompVX para SPL de alta eficiencia.
                </p>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-3">Modelos disponibles</div>
                <div className="space-y-2">
                  {[
                    { mod: 'L7S 8"',     size: '8"',  rms: '450W',  ohm: 'D2 / D4', img: '/kicker-l7s-8.png'     },
                    { mod: 'L7S 10"',    size: '10"', rms: '600W',  ohm: 'D2 / D4', img: '/kicker-l7s-10.png'    },
                    { mod: 'L7S 12"',    size: '12"', rms: '750W',  ohm: 'D2 / D4', img: '/kicker-l7s-12.png'    },
                    { mod: 'L7S 15"',    size: '15"', rms: '1000W', ohm: 'D2 / D4', img: '/kicker-l7s-15.png'    },
                    { mod: 'CompVX 10"', size: '10"', rms: '600W',  ohm: 'D2 / D4', img: '/kicker-compvx-10.png' },
                    { mod: 'CompVX 12"', size: '12"', rms: '800W',  ohm: 'D2 / D4', img: '/kicker-compvx-12.png' },
                    { mod: 'CompVX 15"', size: '15"', rms: '1000W', ohm: 'D2 / D4', img: '/kicker-compvx-15.png' },
                  ].map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setAmpliModal({ label: `Kicker ${p.mod}`, img: p.img })}
                      className="w-full grid grid-cols-4 items-center py-2.5 px-3 sm:px-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#FF0000]/50 hover:bg-red-50 transition-colors text-xs sm:text-sm text-left"
                    >
                      <span className="font-black text-[#111111]">{p.mod}</span>
                      <span className="text-gray-500 text-center">{p.size}</span>
                      <span className="text-[#FF0000] font-bold text-center">{p.rms} RMS</span>
                      <span className="text-gray-400 text-xs text-right">{p.ohm}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card Rockford Fosgate */}
            <motion.div
              {...fadeUp(0.2)}
              className="bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.12)] transition-all duration-500 overflow-hidden"
            >
              <div className="relative h-24 flex items-center px-8" style={{ background: 'linear-gradient(135deg, #8B0000 0%, #CC0000 100%)' }}>
                <span className="text-2xl font-black tracking-wide text-white uppercase leading-tight">ROCKFORD<br/>FOSGATE</span>
                <span className="ml-auto px-3 py-1 bg-white text-[#CC0000] text-xs font-black uppercase tracking-wider">
                  Power & Punch
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-black mb-1 text-[#111111]">Línea Rockford Fosgate</h3>
                <p className="text-gray-500 mb-6 leading-relaxed text-sm">
                  Serie Punch P3 para SPL equilibrado. Serie Power T1 para potencia de competición con tecnología VAST patentada.
                </p>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-3">Modelos disponibles</div>
                <div className="space-y-2">
                  {[
                    { mod: 'Punch P3 10"', size: '10"', rms: '500W',  ohm: 'D2 / D4', img: '/rf-punch-p3-10.png' },
                    { mod: 'Punch P3 12"', size: '12"', rms: '600W',  ohm: 'D2 / D4', img: '/rf-punch-p3-12.png' },
                    { mod: 'Punch P3 15"', size: '15"', rms: '600W',  ohm: 'D2 / D4', img: '/rf-punch-p3-15.png' },
                    { mod: 'Power T1 10"', size: '10"', rms: '600W',  ohm: 'D2 / D4', img: '/rf-power-t1-10.png' },
                    { mod: 'Power T1 12"', size: '12"', rms: '800W',  ohm: 'D2 / D4', img: '/rf-power-t1-12.png' },
                    { mod: 'Power T1 15"', size: '15"', rms: '1000W', ohm: 'D2 / D4', img: '/rf-power-t1-15.png' },
                  ].map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setAmpliModal({ label: `Rockford Fosgate ${p.mod}`, img: p.img })}
                      className="w-full grid grid-cols-4 items-center py-2.5 px-3 sm:px-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#FF0000]/50 hover:bg-red-50 transition-colors text-xs sm:text-sm text-left"
                    >
                      <span className="font-black text-[#111111]">{p.mod}</span>
                      <span className="text-gray-500 text-center">{p.size}</span>
                      <span className="text-[#FF0000] font-bold text-center">{p.rms} RMS</span>
                      <span className="text-gray-400 text-xs text-right">{p.ohm}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>

          {/* Banner instalaciones — imagen oscura, overlay oscuro, texto blanco (correcto) */}
          <motion.div
            {...fadeUp(0.2)}
            className="relative rounded-2xl overflow-hidden border border-gray-200 hover:border-[#FF0000]/40 transition-all duration-500 group shadow-sm"
          >
            <img
              src="/coche-referencia.png"
              alt="Instalación JBsonic"
              className="w-full h-[420px] sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
            <div className="absolute inset-0 flex items-center px-5 sm:px-10">
              <div className="max-w-lg">
                <div className="text-[10px] text-[#FF0000] font-black uppercase tracking-widest mb-2 sm:mb-3">Nuestro trabajo</div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-2 sm:mb-3 leading-tight text-white">
                  Instalaciones de <span className="text-[#FF0000]">Referencia</span>
                </h3>
                <p className="hidden sm:block text-white/70 text-sm mb-6 leading-relaxed max-w-sm">
                  Cada instalación es una obra de ingeniería. Desde deportivos hasta SUV, llevamos el audio al límite físico del vehículo.
                </p>
                <p className="sm:hidden text-white/70 text-xs mb-4 leading-relaxed">
                  Desde deportivos hasta SUV, llevamos el audio al límite físico del vehículo.
                </p>
                <a
                  href="mailto:jbsonic15@gmail.com"
                  className="inline-block px-5 sm:px-7 py-2.5 sm:py-3 bg-[#FF0000] text-white font-black text-xs sm:text-sm uppercase tracking-wider hover:bg-white hover:text-[#FF0000] transition-all duration-300"
                  style={{ boxShadow: '0 0 20px rgba(255,0,0,0.4)' }}
                >
                  Quiero una instalación así
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PANTALLAS ANDROID & CARPLAY ────────────────────────────── */}
      <section id="pantallas" className="py-28 bg-[#f8f8f8] relative border-t border-gray-200 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#FF0000]/4 blur-[160px] rounded-full" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#FF0000]/3 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">

          {/* Cabecera */}
          <motion.div {...fadeUp(0)} className="mb-14">
            <SectionLabel>Multimedia & Conectividad</SectionLabel>
            <h2 className="text-4xl sm:text-5xl font-black mb-4 leading-tight">
              Pantallas Android &{' '}
              <span className="text-[#FF0000]">CarPlay</span>
            </h2>
            <p className="text-gray-500 max-w-xl leading-relaxed">
              Instalamos pantallas Android y Apple CarPlay para todo tipo de vehículo. Tu coche conectado, con GPS integrado, manos libres y control total desde la pantalla.
            </p>
          </motion.div>

          {/* Grid principal: 3 categorías */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

            {/* Android */}
            <motion.div
              {...fadeUp(0.1)}
              className="bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.10)] transition-all duration-500 overflow-hidden group"
            >
              <div
                className="relative h-44 overflow-hidden cursor-pointer"
                onClick={() => setAmpliModal({ label: 'Pantallas Android', img: '/pantalla-android.png' })}
              >
                <img src="/pantalla-android.png" alt="Pantalla Android" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FF0000] text-white text-[10px] font-black uppercase tracking-wider">Android OS</span>
              </div>
              <div className="p-7">
                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-1">Sistema operativo</div>
                <h3 className="text-xl font-black text-[#111111] mb-1">Pantallas Android</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Android OS con acceso a Google Maps, Waze, Spotify y cualquier app de Google Play. WiFi, 4G y actualizaciones OTA.
                </p>
                <ul className="space-y-2">
                  {[
                    '7" / 9" / 10" / 12" táctil',
                    'Android 12 / 13',
                    'GPS integrado + WiFi + BT 5.0',
                    'Entrada cámara trasera',
                    'Control de volante compatible',
                    'DSP de audio incorporado',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Apple CarPlay */}
            <motion.div
              {...fadeUp(0.2)}
              className="bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.10)] transition-all duration-500 overflow-hidden"
            >
              <div className="h-2 bg-[#111111]" />
              <div className="p-7">
                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-1">Ecosistema Apple</div>
                <h3 className="text-xl font-black text-[#111111] mb-1">Apple CarPlay</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Integración nativa con iPhone. Maps, llamadas, mensajes y música desde la pantalla del coche con interfaz CarPlay certificada.
                </p>
                <ul className="space-y-2">
                  {[
                    'CarPlay con y sin cable',
                    'Android Auto simultáneo',
                    'Pantalla desde 7" a 10"',
                    'Siri por voz desde el volante',
                    'Mirroring de pantalla iPhone',
                    'Compatible con iOS 14+',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#111111] rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* OEM específicas */}
            <motion.div
              {...fadeUp(0.3)}
              className="bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.10)] transition-all duration-500 overflow-hidden"
            >
              <div className="h-2 bg-gradient-to-r from-[#FF0000] to-[#111111]" />
              <div className="p-7">
                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-1">Modelos específicos</div>
                <h3 className="text-xl font-black text-[#111111] mb-1">OEM por Modelo</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Pantallas diseñadas para el hueco exacto de tu vehículo. Sin adaptadores, sin huecos, aspecto de fábrica con tecnología moderna.
                </p>
                <ul className="space-y-2">
                  {[
                    { label: 'VW / Seat / Skoda',       img: '/oem-vw.png'    },
                    { label: 'BMW / Mini',               img: '/oem-bmw.png'   },
                    { label: 'Ford / Opel / Renault',    img: '/oem-ford.png'  },
                    { label: 'Toyota / Nissan / Hyundai',img: '/oem-toyota.png'},
                    { label: 'Peugeot / Citroën / DS',   img: null             },
                    { label: 'Mercedes / Audi',          img: null             },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-70" />
                      {item.img ? (
                        <button
                          onClick={() => setAmpliModal({ label: item.label, img: item.img })}
                          className="hover:text-[#FF0000] transition-colors hover:underline underline-offset-2 text-left"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Fila de características destacadas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { val: '+50',   label: 'Marcas de coches compatibles' },
              { val: '7–12"', label: 'Tamaños de pantalla disponibles' },
              { val: '4K',    label: 'Resolución máxima de pantalla' },
              { val: '100%',  label: 'Instalación limpia y sin rastro' },
            ].map((s, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.1 * i)}
                className="bg-white rounded-2xl border border-gray-200 p-5 text-center hover:border-[#FF0000]/40 transition-all duration-300"
              >
                <div className="text-3xl font-black text-[#FF0000] mb-1">{s.val}</div>
                <div className="text-xs text-gray-500 leading-snug">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Banner CTA */}
          <motion.div
            {...fadeUp(0.2)}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-white rounded-2xl border border-gray-200 p-8 hover:border-[#FF0000]/30 transition-all duration-300"
          >
            <div>
              <h3 className="text-2xl font-black mb-1 text-[#111111]">¿No sabes qué pantalla encaja en tu coche?</h3>
              <p className="text-gray-500 text-sm">Dinos la marca, modelo y año y te buscamos la solución exacta.</p>
            </div>
            <a
              href="mailto:jbsonic15@gmail.com"
              className="flex-shrink-0 px-8 py-4 bg-[#FF0000] text-white font-black text-sm uppercase tracking-[0.2em] hover:bg-[#cc0000] transition-all duration-300 whitespace-nowrap rounded-none"
              style={{ boxShadow: '0 0 20px rgba(255,0,0,0.3)' }}
            >
              Consultar pantalla
            </a>
          </motion.div>

        </div>
      </section>

      {/* ── MATERIAL DE INSTALACIÓN ─────────────────────────────────── */}
      <section id="instalacion" className="py-28 bg-[#f8f8f8] relative border-t border-gray-200 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#FF0000]/4 blur-[160px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FF0000]/3 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div className="text-center mb-20" {...fadeUp()}>
            <SectionLabel>Instalación Profesional</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-[#111111]">
              MATERIAL DE <span className="text-[#FF0000]">INSTALACIÓN</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Todo lo que necesitas para una instalación limpia, segura y de competición. Sin atajos, sin compromisos.
            </p>
          </motion.div>

          {/* Bloque 1: Cableado */}
          <div className="mb-20">
            <motion.div className="flex items-center gap-4 mb-10" {...fadeUp()}>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FF0000]/25" />
              <div className="flex items-center gap-3 px-6 py-2 bg-white border border-[#FF0000]/30 rounded-full shadow-sm">
                <Zap className="w-4 h-4 text-[#FF0000]" />
                <span className="text-[#FF0000] font-black text-xs uppercase tracking-[0.25em]">Cableado & Alimentación</span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FF0000]/25" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cableadoItems.map((cat, i) => (
                <motion.div
                  key={i}
                  {...fadeUp(i * 0.08)}
                  whileHover={{ y: -6 }}
                  className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_20px_rgba(255,0,0,0.1)] transition-all duration-400 group flex flex-col"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <p className="text-[10px] text-[#FF0000] font-black uppercase tracking-widest mb-1">{cat.sub}</p>
                      <h3 className="text-base font-black text-[#111111] leading-tight">{cat.title}</h3>
                    </div>
                    <div className="p-2.5 bg-[#FF0000]/8 rounded-xl border border-[#FF0000]/20 text-[#FF0000] group-hover:bg-[#FF0000]/15 transition-colors flex-shrink-0">
                      {cat.icon}
                    </div>
                  </div>
                  <ul className="space-y-2 mt-auto">
                    {cat.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bloque 2: Accesorios */}
          <div>
            <motion.div className="flex items-center gap-4 mb-10" {...fadeUp()}>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FF0000]/25" />
              <div className="flex items-center gap-3 px-6 py-2 bg-white border border-[#FF0000]/30 rounded-full shadow-sm">
                <Wrench className="w-4 h-4 text-[#FF0000]" />
                <span className="text-[#FF0000] font-black text-xs uppercase tracking-[0.25em]">Accesorios de Instalación</span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FF0000]/25" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {accesoriosItems.map((cat, i) => (
                <motion.div
                  key={i}
                  {...fadeUp(i * 0.08)}
                  whileHover={{ y: -6 }}
                  className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_20px_rgba(255,0,0,0.1)] transition-all duration-400 group flex flex-col"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <p className="text-[10px] text-[#FF0000] font-black uppercase tracking-widest mb-1">{cat.sub}</p>
                      <h3 className="text-base font-black text-[#111111] leading-tight">{cat.title}</h3>
                    </div>
                    <div className="p-2.5 bg-[#FF0000]/8 rounded-xl border border-[#FF0000]/20 text-[#FF0000] group-hover:bg-[#FF0000]/15 transition-colors flex-shrink-0">
                      {cat.icon}
                    </div>
                  </div>
                  <ul className="space-y-2 mt-auto">
                    {cat.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA instalación */}
          <motion.div
            {...fadeUp(0.2)}
            className="mt-14 p-8 rounded-2xl border border-[#FF0000]/25 bg-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
          >
            <div>
              <h3 className="text-2xl font-black mb-1 text-[#111111]">¿Necesitas asesoramiento de instalación?</h3>
              <p className="text-gray-500">Cuéntanos tu sistema y te decimos exactamente qué necesitas.</p>
            </div>
            <a
              href="mailto:jbsonic15@gmail.com"
              className="flex-shrink-0 px-8 py-4 bg-[#FF0000] text-white font-black text-sm uppercase tracking-[0.2em] hover:bg-[#cc0000] transition-all duration-300 whitespace-nowrap"
              style={{ boxShadow: '0 0 20px rgba(255,0,0,0.3)' }}
            >
              Escribir un email
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── SQ vs SPL ──────────────────────────────────────────────── */}
      <section id="tecnologia" className="py-28 bg-white relative border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <SectionLabel>Filosofía de diseño</SectionLabel>
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-[#111111]">
                PRESIÓN EXTREMA.<br />
                <span className="text-[#FF0000]">FIDELIDAD CRISTALINA.</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Nuestra filosofía desafía el estándar de la industria. No creemos que debas sacrificar la calidad de sonido (SQ) para obtener una presión sonora monstruosa (SPL).
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Conos de ultra-baja masa, bobinas optimizadas térmicamente y motores de alta linealidad: los equipos{' '}
                <span className="text-[#111111] font-bold">JBSONIC</span> reproducen cada matiz con precisión quirúrgica, incluso al máximo volumen.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0000]/8 to-[#FF0000]/4 blur-[80px] rounded-full" />
              <div className="relative bg-white border border-gray-200 p-8 rounded-3xl flex flex-col gap-4 shadow-sm">
                {[
                  { icon: <Activity className="w-8 h-8" />, title: 'Sound Quality (SQ)', desc: 'Respuesta plana y armónicos controlados.' },
                  { icon: <Volume2 className="w-8 h-8" />, title: 'Sound Pressure Level (SPL)', desc: 'Impacto físico y presencia ensordecedora.' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-6 p-5 bg-gray-50 rounded-2xl border border-gray-200 hover:border-[#FF0000]/40 transition-colors"
                  >
                    <div className="p-4 bg-[#FF0000]/8 rounded-xl text-[#FF0000] flex-shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold text-[#111111] mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TECH SPECS ─────────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden bg-[#f8f8f8] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <SectionLabel>Especificaciones</SectionLabel>
              <h2 className="text-4xl font-black mb-6 text-[#111111]">
                TELEMETRÍA<br />DE <span className="text-[#FF0000]">RENDIMIENTO</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Nuestros números no mienten. Cada componente es sometido a pruebas extremas simulando las peores condiciones de competición.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Potencia RMS (Subwoofer 15")', value: '3500W' },
                  { label: 'Sensibilidad (Línea SQ)', value: '98 dB' },
                  { label: 'Eficiencia (Amps Clase D)', value: '>85%' },
                  { label: 'Excursión máxima (X-Max)', value: '±40mm' },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    {...fadeUp(i * 0.07)}
                    className="bg-white px-5 py-4 border-l-4 border-[#FF0000] rounded-r-xl flex justify-between items-center hover:shadow-[0_2px_16px_rgba(255,0,0,0.12)] transition-all"
                  >
                    <span className="text-gray-600 font-medium uppercase tracking-wider text-sm">{s.label}</span>
                    <span className="text-[#FF0000] font-black text-2xl">{s.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="relative">
              <div className="absolute inset-0 bg-[#FF0000]/6 blur-[100px] rounded-full" />
              <div className="relative bg-white border border-gray-200 p-8 rounded-3xl grid grid-cols-2 gap-4 shadow-sm">
                {[
                  { icon: <ShieldAlert className="w-9 h-9" />, title: 'Doble Araña', sub: 'Nomex reforzado' },
                  { icon: <Activity className="w-9 h-9" />, title: 'Refrigeración', sub: 'Aero-Venting 2.0' },
                  { icon: <Zap className="w-9 h-9" />, title: 'Bobina Flat', sub: 'CCAW 4 capas' },
                  { icon: <Volume2 className="w-9 h-9" />, title: 'Motor X-Max', sub: 'Excursión +40mm' },
                ].map((f, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center hover:border-[#FF0000]/30 transition-colors">
                    <div className="text-[#FF0000] mx-auto mb-3 flex justify-center">{f.icon}</div>
                    <h4 className="text-[#111111] font-bold mb-1 text-sm">{f.title}</h4>
                    <p className="text-xs text-gray-500">{f.sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── POWERHOUSE BANNER ──────────────────────────────────────── */}
      <section className="relative py-36 overflow-hidden bg-white border-y border-[#FF0000]/20">
        <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center">
          <span className="text-[18vw] font-black tracking-tighter whitespace-nowrap text-gray-100">JBSONIC</span>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div {...fadeUp()}>
            <Radio className="w-14 h-14 text-[#FF0000] mx-auto mb-8 animate-pulse" />
            <h2 className="text-3xl md:text-6xl font-black text-[#111111] leading-tight mb-10">
              CREADO PARA QUIENES BUSCAN ALGO MÁS QUE{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #FF0000, #cc0000)' }}>
                SONIDO
              </span>
              : UNA EXPERIENCIA QUE SE SIENTE.
            </h2>
            <a
              href="mailto:jbsonic15@gmail.com"
              className="inline-block px-12 py-5 bg-[#FF0000] text-white font-black text-lg uppercase tracking-widest hover:bg-[#cc0000] transition-all duration-300"
              style={{ boxShadow: '0 4px 30px rgba(255,0,0,0.4)' }}
            >
              Únete a la Revolución
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="bg-[#f8f8f8] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Marca */}
          <div>
            <div className="mb-4">
              <span className="text-xl font-black tracking-tighter text-[#111111]">
                JB<span className="text-[#FF0000]">SONIC</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Sistemas de Audio Car. Fabricamos altavoces, subwoofers y amplificadores de competición para quienes exigen lo máximo.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-gray-400 mb-5">Navegación</h4>
            <ul className="space-y-3">
              {[
                { label: 'Productos', href: '#productos' },
                { label: 'Material de Instalación', href: '#instalacion' },
                { label: 'Tecnología', href: '#tecnologia' },
              ].map(l => (
                <li key={l.href}>
                  <a href={l.href} className="text-gray-600 hover:text-[#FF0000] text-sm font-medium transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.25em] text-gray-400 mb-5">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF0000] flex-shrink-0" />
                <a href="mailto:jbsonic15@gmail.com" className="hover:text-[#FF0000] transition-colors">jbsonic15@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#FF0000] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                <a
                  href="https://www.instagram.com/jbsonic7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF0000] transition-colors"
                >
                  @jbsonic7
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1">
                <MapPin className="w-4 h-4 text-[#FF0000] flex-shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=Carrer+de+la+Riera+de+Canals+25+Sant+Andreu+de+la+Barca+Barcelona"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF0000] transition-colors leading-snug"
                >
                  Carrer de la Riera de Canals, 25<br />
                  08740 Sant Andreu de la Barca, Barcelona
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 py-6 text-center">
          <p className="text-gray-400 text-xs font-medium tracking-wider uppercase">
            &copy; 2026 JBSONIC — Sistemas de Audio Car. Todos los derechos reservados.
          </p>
        </div>
      </footer>


      {/* Modal amplificador */}
      {ampliModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setAmpliModal(null)}
        >
          <div
            className="relative bg-white rounded-2xl overflow-hidden shadow-2xl max-w-lg w-full"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setAmpliModal(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-black/60 hover:bg-[#FF0000] text-white rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={ampliModal.img}
              alt={ampliModal.label}
              className="w-full object-contain max-h-[70vh]"
            />
            <div className="px-6 py-4 border-t border-gray-100">
              <p className="font-black text-[#111111] text-sm">{ampliModal.label}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
