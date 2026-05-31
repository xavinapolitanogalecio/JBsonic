import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert, Zap, Radio, Activity, Volume2, Phone, MapPin,
  Cable, Wrench, CircuitBoard, Layers, Plug, Magnet,
  Menu, X,
} from 'lucide-react';

const WhatsAppIcon = ({ className = "w-7 h-7" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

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
      icon: <Layers className="w-6 h-6" />,
      title: 'Material Antivibrante',
      sub: 'Silencio activo',
      items: ['Plancha bituminosa 2 mm', 'Plancha butílica 3 mm — pro', 'Espuma cerrada de célula', 'Kit puertas delanteras completo'],
    },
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
    {
      icon: <ShieldAlert className="w-6 h-6" />,
      title: 'Herrajes & Montaje',
      sub: 'Fijación profesional',
      items: ['Tornillería inox M5/M6 kit', 'Pasacables de goma Ø8/10/12mm', 'Bridas de nylon negras 100u', 'Canaleta recoge-cables 1m'],
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden font-sans text-[#111111]">

      {/* WhatsApp flotante */}
      <a
        href="https://wa.me/34612582879"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] hover:bg-[#1ebe57] text-white p-4 rounded-full shadow-[0_0_24px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      >
        <WhatsAppIcon />
        <span className="absolute right-full mr-4 bg-gray-900/95 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-gray-700">
          612 58 28 79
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
            href="https://wa.me/34612582879"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-6 py-2 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#111111] transition-all duration-300 font-bold text-sm"
          >
            <Phone className="w-4 h-4" /> 612 58 28 79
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
            href="https://wa.me/34612582879"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: navLinks.length * 0.07 }}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-8 py-4 bg-[#FF0000] text-white font-black text-sm uppercase tracking-widest mt-4"
            style={{ boxShadow: '0 0 30px rgba(255,0,0,0.5)' }}
          >
            <Phone className="w-4 h-4" /> 612 58 28 79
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
            Audio de competición. Ingeniería sin compromiso. Para los que no solo escuchan la música, sino que la sienten en el pecho.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="https://wa.me/34612582879"
              target="_blank"
              rel="noopener noreferrer"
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

            {/* Card grande: Línea Competición con foto */}
            <motion.div
              {...fadeUp(0.1)}
              className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 hover:border-[#FF0000]/50 hover:shadow-[0_4px_30px_rgba(255,0,0,0.12)] transition-all duration-500 overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/subwoofer.png"
                  alt="Subwoofer JBsonic Competición"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#FF0000] text-white text-xs font-black uppercase tracking-wider">
                  Gravedad Series
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-black mb-2 text-[#111111]">Línea Competición</h3>
                <p className="text-gray-500 mb-7 leading-relaxed text-sm">
                  Subwoofers SPL de alta excursión. Bobinas masivas, conos de ultra-baja masa y motores de potencia extrema para destrozar medidores.
                </p>

                <div className="text-[10px] font-black uppercase tracking-widest text-[#FF0000] mb-3">Modelos disponibles</div>
                <div className="overflow-x-auto -mx-1">
                  <div className="min-w-[280px] space-y-2 px-1">
                    {[
                      { mod: 'GRV-8',  size: '8"',  rms: '800W',  ohm: '2Ω / 4Ω' },
                      { mod: 'GRV-10', size: '10"', rms: '1200W', ohm: '2Ω / 4Ω' },
                      { mod: 'GRV-12', size: '12"', rms: '2000W', ohm: '2Ω / 4Ω' },
                      { mod: 'GRV-15', size: '15"', rms: '3500W', ohm: '2Ω / 4Ω' },
                      { mod: 'GRV-18', size: '18"', rms: '5000W', ohm: '1Ω / 2Ω' },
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
                    'Tweeter Dome 25mm — 150W',
                    'Tweeter Bullet 20mm — 100W',
                    'Medio 4" — 200W RMS',
                    'Medio 6" — 300W RMS',
                    'Kit 2 vías 6.5" componentes',
                    'Kit 3 vías completo 6.5"',
                    'Sub SQ 10" — 500W RMS',
                    'Sub SQ 12" — 800W RMS',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-70" />
                      {item}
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
                    'Mono 500W RMS — Clase D',
                    'Mono 1000W RMS — Clase D',
                    'Mono 2000W RMS — Clase D',
                    'Mono 3500W RMS — Clase D',
                    '4 canales 4×100W — Clase AB',
                    '4 canales 4×200W — Clase D',
                    '5 canales 4×75W + 1×500W',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full flex-shrink-0 opacity-70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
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
                  href="https://wa.me/34612582879"
                  target="_blank"
                  rel="noopener noreferrer"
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
              href="https://wa.me/34612582879"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 px-8 py-4 bg-[#FF0000] text-white font-black text-sm uppercase tracking-[0.2em] hover:bg-[#cc0000] transition-all duration-300 whitespace-nowrap"
              style={{ boxShadow: '0 0 20px rgba(255,0,0,0.3)' }}
            >
              Hablar con un técnico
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
              DISEÑADO PARA LOS QUE NO SOLO{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #FF0000, #cc0000)' }}>
                ESCUCHAN LA MÚSICA
              </span>
              , SINO QUE LA SIENTEN EN EL PECHO.
            </h2>
            <a
              href="https://wa.me/34612582879"
              target="_blank"
              rel="noopener noreferrer"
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
                <Phone className="w-4 h-4 text-[#FF0000] flex-shrink-0" />
                <a href="tel:+34612582879" className="hover:text-[#FF0000] transition-colors">612 58 28 79</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#25D366] flex-shrink-0"><WhatsAppIcon className="w-4 h-4" /></span>
                <a href="https://wa.me/34612582879" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF0000] transition-colors">
                  WhatsApp directo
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

    </div>
  );
}

export default App;
