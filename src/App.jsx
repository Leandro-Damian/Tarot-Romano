import { useEffect, useState } from 'react'
import {
  Banknote,
  Briefcase,
  Clock,
  Compass,
  DollarSign,
  Heart,
  HelpCircle,
  Instagram,
  MapPin,
  Menu,
  Monitor,
  Music2,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react'
import AmbientBackground from './components/AmbientBackground'

/**
 * Imágenes en public/images/
 * - favicon.svg (ya ubicado)
 * - sobre-mi.webp o sobre-mi.jpg
 * - mesa-cuantica-arbol-de-la-vida.jpeg (Terapias)
 */
const ASSETS = {
  favicon: '/images/tarot_favicon.png',
  sobreMi: '/images/sobre-mi.webp',
  mesaCuantica: '/images/mesa-cuantica-arbol-de-la-vida.jpeg',
  whatsapp: '/images/social/whatsapp.svg',
}

const WHATSAPP_MESSAGE = encodeURIComponent(
  '¡Hola! Acabo de visitar tu web y estoy interesada en tus servicios.',
)

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre Mí', href: '#sobre-mi' },
  { label: 'Terapias Holísticas', href: '#terapias' },
  { label: 'Lecturas', href: '#lecturas' },
  { label: 'Contacto', href: '#contacto' },
]

const MESA_CUANTICA_BENEFICIOS = [
  'Harmonización energética',
  'Reconexión con el propósito de vida',
  'Sanación de patrones limitantes',
  'Protección energética',
  'Potenciación',
]

const LECTURAS = [
  {
    title: 'Lectura de 1 pregunta 🔮',
    Icon: HelpCircle,
    description: 'Incluye 1 pregunta y un oráculo a desarrollar.',
    priceArs: '$4.000 ARS',
    priceUsd: '$4 USD',
  },
  {
    title: 'Evolución de pareja 💜',
    Icon: Heart,
    description:
      '¿Cómo está la pareja? Situación actual, situación futura, consejos y demás.',
    priceArs: '$15.000 ARS',
    priceUsd: '$15 USD',
  },
  {
    title: 'Evolución emocional ✨',
    Icon: Sparkles,
    description: '¿Qué siente por mí? ¿Qué piensa? ¿Qué quiere lograr? etc.',
    priceArs: '$12.500 ARS',
    priceUsd: '$12.50 USD',
  },
  {
    title: 'Análisis laboral 💸',
    Icon: Briefcase,
    description: 'Incluye mensaje del oráculo.',
    priceArs: '$12.500 ARS',
    priceUsd: '$12.50 USD',
  },
  {
    title: 'Personalizada - Temas diversos 🌟',
    Icon: Wand2,
    description:
      'Temas de consulta que no están en el catálogo e incluye mensaje del oráculo.',
    priceArs: '$12.500 ARS',
    priceUsd: '$12.50 USD',
  },
  {
    title: 'Preguntas al péndulo 🧭',
    Icon: Compass,
    description: 'Se complementa con mensaje del oráculo.',
    priceArs: '$3.000 ARS',
    priceUsd: '$3 USD',
  },
]

const PAYMENT_METHODS = [
  { name: 'MercadoPago', className: 'border-sky-500/40 text-sky-300' },
  { name: 'NaranjaX', className: 'border-orange-500/40 text-orange-300' },
  { name: 'Prex', className: 'border-violet-500/40 text-violet-300' },
  { name: 'PayPal', className: 'border-blue-500/40 text-blue-300' },
]

const SOCIAL_LINKS = [
  {
    label: 'WhatsApp',
    href: `https://wa.me/5491166188421?text=${WHATSAPP_MESSAGE}`,
    detail: '+54 9 11 6618-8421',
    iconSrc: ASSETS.whatsapp,
    external: true,
    iconClass: 'text-gray-300 group-hover:text-green-400',
    hoverBorder: 'group-hover:border-green-500/40',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tarotwiccano12',
    detail: '@tarotwiccano12',
    Icon: Instagram,
    external: true,
    iconClass: 'text-gray-300 group-hover:text-pink-400',
    hoverBorder: 'group-hover:border-pink-500/40',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@tarotihada?_r=1&_t=ZS-97Id2iI8Q5M',
    detail: '@tarotihada',
    Icon: Music2,
    external: true,
    iconClass: 'text-gray-300 group-hover:text-black',
    iconWrapper: 'group-hover:scale-110 group-hover:border-white/50 group-hover:bg-white',
    hoverBorder: 'group-hover:border-neutral-600/50',
  },
]

const SECTION_TITLE =
  'font-serif font-semibold text-purple-100 tracking-[0.01em] leading-tight'

const CTA_BUTTON =
  'inline-block rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3.5 font-sans text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]'

const GLASS_PANEL =
  'rounded-2xl border border-purple-900/40 bg-purple-950/20 backdrop-blur-sm'

// ——— Glow cosmos ———
function CosmosGlow({ variant = 'hero' }) {
  const isHero = variant === 'hero'
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full bg-purple-600/10 blur-[120px] ${
          isHero
            ? 'left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2'
            : 'left-0 top-1/3 h-[400px] w-[400px]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full bg-indigo-600/10 blur-[100px] ${
          isHero
            ? 'bottom-0 right-0 h-[350px] w-[350px]'
            : 'bottom-1/4 right-0 h-[450px] w-[450px]'
        }`}
      />
    </>
  )
}

function NavLink({ href, label, onClick, className = '' }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative text-sm text-gray-300 transition-colors duration-300 hover:text-purple-400 ${className}`}
    >
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-purple-400 transition-all duration-300 group-hover:w-full" />
    </a>
  )
}

function LecturaCardTitle({ Icon, title }) {
  return (
    <h3 className="mb-2 flex items-start gap-2.5 font-sans text-lg font-medium text-purple-100">
      <Icon
        className="mt-0.5 h-5 w-5 shrink-0 text-purple-400"
        aria-hidden="true"
      />
      <span>{title}</span>
    </h3>
  )
}

function AssetImage({ src, sources, alt, className, placeholder }) {
  const paths = sources ?? [src]
  const [pathIndex, setPathIndex] = useState(0)

  if (pathIndex >= paths.length) {
    return placeholder
  }

  return (
    <img
      src={paths[pathIndex]}
      alt={alt}
      className={className}
      onError={() => setPathIndex((i) => i + 1)}
    />
  )
}

function SocialLinkIcon({ iconSrc, Icon, iconClass }) {
  if (iconSrc) {
    return (
      <img
        src={iconSrc}
        alt=""
        className={`h-5 w-5 transition-colors duration-300 ${iconClass}`}
        aria-hidden="true"
      />
    )
  }

  return (
    <Icon
      className={`h-5 w-5 transition-colors duration-300 ${iconClass}`}
      aria-hidden="true"
    />
  )
}

// ——— Navbar ———
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('mobile-menu-open', menuOpen)
    return () => document.documentElement.classList.remove('mobile-menu-open')
  }, [menuOpen])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-purple-500/20 bg-[#07020d]/70 backdrop-blur-xl">
      <nav
        className="relative z-50 mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          className="font-serif text-xl font-semibold tracking-[0.01em] text-purple-100 transition-colors duration-300 hover:text-purple-300"
          onClick={() => setMenuOpen(false)}
        >
          Tarot Romano
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} label={link.label} />
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-md border border-purple-900/50 p-2 text-purple-100 transition-colors duration-300 hover:border-purple-500/50 hover:text-purple-300 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <button
        type="button"
        aria-label="Cerrar menú"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-[#07020d]/70 backdrop-blur-sm transition-opacity duration-300 ease-out md:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        id="mobile-menu"
        className={`absolute left-0 right-0 top-full z-50 overflow-hidden border-b border-purple-500/20 bg-[#07020d]/70 shadow-xl shadow-purple-950/40 backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
          menuOpen
            ? 'visible max-h-[min(80vh,28rem)] translate-y-0 opacity-100'
            : 'pointer-events-none invisible max-h-0 -translate-y-2 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <NavLink
                href={link.href}
                label={link.label}
                onClick={handleNavClick}
                className="block py-3"
              />
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative scroll-mt-20 overflow-hidden py-16 md:py-28"
    >
      <CosmosGlow variant="hero" />
      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-6xl items-center px-4 sm:px-6 lg:px-8">
        <div className="w-full text-center">
          <h1
            className={`${SECTION_TITLE} mb-6 text-4xl leading-tight drop-shadow-[0_0_28px_rgba(168,85,247,0.16)] sm:text-5xl md:text-6xl`}
          >
            ¡Hola, soy Alejandra!
          </h1>
          <p className="mx-auto mb-10 max-w-3xl font-sans text-base leading-relaxed text-gray-200/85 sm:text-lg">
            Terapeuta Holística, especializada en flores de bach, reiki, operadora
            de mesa cuántica, tarotista y especialista en rituales de velomancia.
          </p>
          <a
            href="#contacto"
            className="inline-block rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3.5 font-sans text-sm font-medium text-white shadow-[0_0_22px_rgba(124,58,237,0.28)] transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(168,85,247,0.42),0_0_16px_rgba(217,170,84,0.14)] active:scale-[0.99]"
          >
            Reservar una consulta
          </a>
        </div>
      </div>
    </section>
  )
}

function SobreMi() {
  const fotoPlaceholder = (
    <span className="font-sans text-sm text-gray-500">
      Foto de perfil — próximamente
    </span>
  )

  return (
    <section id="sobre-mi" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-2 md:gap-12">
        {/* md+: imagen izquierda | móvil: imagen arriba */}
        <AssetImage
          sources={[
            '/images/sobre-mi.webp',
            '/images/sobre-mi.jpg',
            '/images/sobre-mi.jpeg',
            '/images/sobre-mi.png',
          ]}
          alt="Alejandra Romano — Tarot Romano"
          className="aspect-square w-full rounded-2xl border border-white/10 object-cover object-center shadow-[0_0_0_1px_rgba(196,181,253,0.08),0_12px_40px_-12px_rgba(88,28,135,0.45),0_0_28px_-10px_rgba(217,170,84,0.12)] md:order-1 lg:max-h-[520px]"
          placeholder={
            <div
              className="flex aspect-square w-full items-center justify-center rounded-2xl border border-white/10 bg-purple-950/20 shadow-[0_0_0_1px_rgba(196,181,253,0.08),0_12px_40px_-12px_rgba(88,28,135,0.45),0_0_28px_-10px_rgba(217,170,84,0.12)] backdrop-blur-sm md:order-1"
              aria-label="Foto de perfil de Alejandra Romano"
            >
              {fotoPlaceholder}
            </div>
          }
        />

        {/* md+: texto derecha | móvil: texto abajo */}
        <div className="flex flex-col justify-center space-y-6 md:order-2">
          <h2 className={`${SECTION_TITLE} text-3xl sm:text-4xl lg:text-[2.75rem]`}>
            ¿Quién soy y cómo puedo ayudarte?
          </h2>
          <p className="font-sans text-base leading-relaxed text-gray-300 sm:text-lg">
            Desde muy joven sentí una conexión profunda con la energía del
            universo. A través del tarot y otras herramientas espirituales,
            acompaño a quienes buscan claridad, guía y sanación. Comparto este
            don con quienes están listos para escuchar su voz interior.
          </p>
        </div>
      </div>
    </section>
  )
}

function Terapias() {
  const imagenPlaceholder = (
    <div
      className="flex min-h-[240px] w-full items-center justify-center bg-purple-950/20"
      aria-hidden="true"
    >
      <span className="font-sans text-sm text-gray-500">
        mesa-cuantica-arbol-de-la-vida.jpeg
      </span>
    </div>
  )

  return (
    <section id="terapias" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className={`${SECTION_TITLE} mb-8 text-3xl sm:text-4xl md:mb-12`}>
          Terapias Holísticas
        </h2>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
          {/* md+: texto izquierda | móvil: texto arriba */}
          <div className="md:order-1">
            <h3 className={`${SECTION_TITLE} mb-4 text-xl sm:text-2xl`}>
              Mesa Cuántica Árbol de la Vida
            </h3>

            <p className="mb-8 font-sans text-base leading-relaxed text-gray-300">
              Es una herramienta de armonización energética que combina Radiestesia
              (el uso del péndulo), psicotrónica (visualización) y radiónica
              (geometría y códigos sagrados). Se utiliza para desbloquear, equilibrar
              y armonizar.
            </p>

            <div className="space-y-8">
              <div>
                <h4 className="mb-3 font-sans text-lg font-medium text-champagne/90">
                  ¿Cómo funciona?
                </h4>
                <p className="font-sans text-sm leading-relaxed text-gray-400 sm:text-base">
                  La sesión se realiza con un tablero que contiene la estructura del
                  Árbol de la Vida como eje principal junto con otros símbolos, un
                  reloj y diferentes &apos;botones&apos;. Se trabaja con un péndulo,
                  oraciones, decretos, visualizaciones y energías de alta vibración.
                </p>
              </div>

              <div>
                <h4 className="mb-3 font-sans text-lg font-medium text-champagne/90">
                  ¿Qué podemos trabajar?
                </h4>
                <ul className="space-y-2 pl-1">
                  {MESA_CUANTICA_BENEFICIOS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-sm text-gray-400 sm:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne/70"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-sans text-lg font-medium text-champagne/90">
                  ¿Para quién es recomendable?
                </h4>
                <p className="font-sans text-sm leading-relaxed text-gray-400 sm:text-base">
                  Cualquier persona que sienta que necesita claridad, equilibrio o una
                  transformación en su vida. Es ideal si sentís bloqueos emocionales,
                  espirituales o energéticos o si buscas un mayor desarrollo personal.
                </p>
              </div>
            </div>

            <div className="mt-10 text-center md:text-left">
              <a href="#contacto" className={CTA_BUTTON}>
                Agendar una cita
              </a>
            </div>
          </div>

          {/* md+: imagen derecha — object-contain para ver la foto completa sin recorte */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-purple-950/15 shadow-[0_0_0_1px_rgba(196,181,253,0.08),0_12px_40px_-12px_rgba(88,28,135,0.4),0_0_28px_-10px_rgba(217,170,84,0.1)] backdrop-blur-sm md:order-2">
            <AssetImage
              sources={[
                ASSETS.mesaCuantica,
                '/images/mesa-cuantica-arbol-de-la-vida.jpg',
                '/images/mesa-cuantica-arbol-de-la-vida.webp',
              ]}
              alt="Mesa Cuántica Árbol de la Vida"
              className="block h-auto w-full object-contain object-center"
              placeholder={imagenPlaceholder}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function PrecioLectura({ priceArs, priceUsd }) {
  return (
    <div className="mt-auto space-y-2 rounded-xl border border-purple-900/30 bg-purple-950/30 p-3 backdrop-blur-sm">
      <p className="flex items-center gap-2 font-sans text-sm text-purple-300">
        <Banknote
          className="h-4 w-4 shrink-0 text-purple-400/80"
          aria-hidden="true"
        />
        <span>{priceArs}</span>
      </p>
      <p className="flex items-center gap-2 font-sans text-sm text-purple-300/90">
        <DollarSign
          className="h-4 w-4 shrink-0 text-purple-400/80"
          aria-hidden="true"
        />
        <span>{priceUsd}</span>
      </p>
    </div>
  )
}

function Lecturas() {
  return (
    <section
      id="lecturas"
      className="relative scroll-mt-20 overflow-hidden py-16 md:py-24"
    >
      <CosmosGlow variant="lecturas" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className={`${SECTION_TITLE} mb-10 text-2xl sm:text-3xl`}>
          Lecturas de Tarot y Consultas
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LECTURAS.map((lectura) => (
            <article
              key={lectura.title}
              className={`flex h-full flex-col p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-violet-400/35 hover:bg-purple-950/35 hover:shadow-[0_10px_30px_-12px_rgba(124,58,237,0.38),0_0_20px_-10px_rgba(217,170,84,0.2)] ${GLASS_PANEL}`}
            >
              <LecturaCardTitle Icon={lectura.Icon} title={lectura.title} />
              <p className="mb-4 flex-1 font-sans text-sm leading-relaxed text-gray-400">
                {lectura.description}
              </p>
              <PrecioLectura priceArs={lectura.priceArs} priceUsd={lectura.priceUsd} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  return (
    <section id="contacto" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className={`${SECTION_TITLE} mb-10 text-3xl sm:text-4xl`}>
          Contacto y Redes
        </h2>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-6">
            <h3 className="font-sans text-lg font-medium text-purple-100">
              Información
            </h3>
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-purple-400/80"
                  aria-hidden="true"
                />
                <div>
                  <p className="mb-1 font-sans text-sm font-medium text-champagne/90">
                    Ubicación
                  </p>
                  <p className="font-sans text-sm leading-relaxed text-gray-400">
                    Ciudad Autónoma de Buenos Aires, Argentina
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Monitor
                  className="mt-0.5 h-5 w-5 shrink-0 text-purple-400/80"
                  aria-hidden="true"
                />
                <div>
                  <p className="mb-1 font-sans text-sm font-medium text-champagne/90">
                    Modalidad
                  </p>
                  <p className="font-sans text-sm leading-relaxed text-gray-400">
                    Atención a distancia y presencial en CABA
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-purple-400/80"
                  aria-hidden="true"
                />
                <p className="font-sans text-sm leading-relaxed text-gray-400">
                  Horarios de atención: Lunes a Viernes de 10:00 a 22:00
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-sans text-lg font-medium text-purple-100">
              Enlaces de contacto
            </h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map(
                ({
                  label,
                  href,
                  detail,
                  Icon,
                  iconSrc,
                  external,
                  iconClass,
                  iconWrapper,
                  hoverBorder,
                }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      aria-label={`${label}: ${detail}`}
                      className={`group flex items-center gap-4 rounded-2xl border border-purple-900/40 bg-purple-950/20 p-4 transition-all duration-300 hover:bg-purple-950/30 ${hoverBorder}`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-purple-900/40 bg-purple-950/40 transition-all duration-300 ${iconWrapper ?? 'group-hover:scale-110'} ${hoverBorder}`}
                      >
                        <SocialLinkIcon
                          iconSrc={iconSrc}
                          Icon={Icon}
                          iconClass={iconClass}
                        />
                      </span>
                      <span>
                        <span className="block font-sans text-sm font-medium text-purple-100">
                          {label}
                        </span>
                        <span className="block font-sans text-sm text-gray-400">
                          {detail}
                        </span>
                      </span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-champagne/20 bg-[#05010a] bg-[url('/images/bg.webp')] bg-cover bg-center">
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#07020d]/90 via-[#07020d]/75 to-[#05010a]/90"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/25 bg-purple-950/30 text-champagne/90 shadow-[0_0_18px_rgba(233,180,146,0.1)]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-serif text-2xl font-semibold tracking-[0.01em] text-purple-100">
                Tarot Romano
              </p>
            </div>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-gray-300/90">
              Un espacio sagrado para escuchar tu intuición, armonizar tu energía y encontrar claridad en tu camino.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl font-semibold tracking-[0.01em] text-champagne">
              Navegación
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-gray-300/90 transition-colors duration-300 hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl font-semibold tracking-[0.01em] text-champagne">
              Enlaces de interés
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://lecturafree.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-gray-300/90 transition-colors duration-300 hover:text-champagne"
                >
                  Tarot Gratis Online
                </a>
              </li>
              <li>
                <span className="inline-flex cursor-default items-center gap-2 font-sans text-sm text-gray-400/80">
                  <span>Link-In-Bio</span>
                  <span className="rounded-full border border-champagne/20 bg-purple-950/30 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-champagne/75">
                    Próximamente
                  </span>
                </span>
              </li>
              <li>
                <span className="inline-flex cursor-default items-center gap-2 font-sans text-sm text-gray-400/80">
                  <span>Obtén tu carta del día</span>
                  <span className="rounded-full border border-champagne/20 bg-purple-950/30 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-champagne/75">
                    Próximamente
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl font-semibold tracking-[0.01em] text-champagne">
              Medios de pago
            </h3>
            <ul className="flex flex-col items-start gap-3">
              {PAYMENT_METHODS.map(({ name, className }) => (
                <li key={name}>
                  <span
                    className={`inline-flex rounded-lg border bg-purple-950/30 px-4 py-2 font-sans text-xs font-semibold tracking-wide sm:text-sm ${className}`}
                  >
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-champagne/15 pt-6 text-center md:flex-row md:items-center md:justify-between md:gap-6 md:text-left">
          <p className="font-sans text-sm text-gray-400">
            © 2027 Tarot Romano
          </p>
          <a
            href="https://chumbitadev.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm text-purple-300/90 transition-colors duration-300 hover:text-champagne"
          >
            Hecho por chumbitadev 🖥️
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="relative isolate min-h-screen font-sans text-white">
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Terapias />
        <Lecturas />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}
