import React from 'react'
import { useNavigate } from 'react-router-dom'
import { isAuthed, clearAuth } from '../lib/auth'

const carouselImages = [
  {
    src: '/modernus.png',
    alt: 'Modernus daugiabutis mieste',
  },
  {
    src: '/pasirasymas.jpg',
    alt: 'Nuomos sutarties pasirašymas',
  },
  {
    src: '/komunikacija.jpg',
    alt: 'Nuomininkų komunikacija internetu',
  },
]

const funFacts = [
  {
    label: 'Sutaupytas laikas',
    value: '30%',
    desc: 'Vidutiniškai tiek laiko savininkai sutaupo automatizavę sąskaitas ir mokėjimus.',
  },
  {
    label: 'Vėlavimų sumažėjimas',
    value: '-45%',
    desc: 'Naudojant automatiškus priminimus, vėluojančių mokėjimų sumažėja beveik per pusę.',
  },
  {
    label: 'Butų skaičius vienoje sistemoje',
    value: '100+',
    desc: 'Sistema pritaikyta tiek vienam butui, tiek didesniam portfeliui.',
  },
]

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://facebook.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M13.5 9H16V5.75H13.5C10.87 5.75 9 7.62 9 10.25V11.5H6.75V14.75H9V21H12.25V14.75H14.75L16 11.5H12.25V10.25C12.25 9.56 12.81 9 13.5 9Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M8 3.5C5.52 3.5 3.5 5.52 3.5 8V16C3.5 18.48 5.52 20.5 8 20.5H16C18.48 20.5 20.5 18.48 20.5 16V8C20.5 5.52 18.48 3.5 16 3.5H8ZM8 5.5H16C17.38 5.5 18.5 6.62 18.5 8V16C18.5 17.38 17.38 18.5 16 18.5H8C6.62 18.5 5.5 17.38 5.5 16V8C5.5 6.62 6.62 5.5 8 5.5ZM16.75 6.75C16.06 6.75 15.5 7.31 15.5 8C15.5 8.69 16.06 9.25 16.75 9.25C17.44 9.25 18 8.69 18 8C18 7.31 17.44 6.75 16.75 6.75ZM12 8.5C9.93 8.5 8.25 10.18 8.25 12.25C8.25 14.32 9.93 16 12 16C14.07 16 15.75 14.32 15.75 12.25C15.75 10.18 14.07 8.5 12 8.5ZM12 10.5C13.02 10.5 13.75 11.23 13.75 12.25C13.75 13.27 13.02 14 12 14C10.98 14 10.25 13.27 10.25 12.25C10.25 11.23 10.98 10.5 12 10.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M6.5 5.5C6.5 6.6 5.6 7.5 4.5 7.5C3.4 7.5 2.5 6.6 2.5 5.5C2.5 4.4 3.4 3.5 4.5 3.5C5.6 3.5 6.5 4.4 6.5 5.5ZM3 9H6V20.5H3V9ZM10 9H13V10.5C13.44 9.76 14.47 8.5 16.44 8.5C19.09 8.5 20 10.24 20 13.11V20.5H17V13.9C17 12.36 16.61 11.5 15.56 11.5C14.19 11.5 13.5 12.44 13.5 14.4V20.5H10V9Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M20.5 7.5C20.31 6.68 19.68 6.06 18.86 5.86C17.39 5.5 12 5.5 12 5.5C12 5.5 6.61 5.5 5.14 5.86C4.32 6.06 3.69 6.68 3.5 7.5C3.14 8.97 3.14 12 3.14 12C3.14 12 3.14 15.03 3.5 16.5C3.69 17.32 4.32 17.94 5.14 18.14C6.61 18.5 12 18.5 12 18.5C12 18.5 17.39 18.5 18.86 18.14C19.68 17.94 20.31 17.32 20.5 16.5C20.86 15.03 20.86 12 20.86 12C20.86 12 20.86 8.97 20.5 7.5ZM10.5 14.75V9.25L15 12L10.5 14.75Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
]

export default function Landing() {
  const navigate = useNavigate()
  const [slide, setSlide] = React.useState(0)

  React.useEffect(() => {
    if (isAuthed()) {
      clearAuth()
    }
  }, [])

  React.useEffect(() => {
    if (carouselImages.length <= 1) return
    const id = setInterval(() => {
      setSlide((prev) => (prev + 1) % carouselImages.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const currentImage = carouselImages[slide]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="w-full border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-md object-contain" />
            <span className="text-xl font-semibold" style={{ color: 'rgb(247, 68, 78)' }}>
              Butų nuomos paslaugos
            </span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 rounded-lg border border-primary text-white hover:brightness-110"
            style={{ backgroundColor: 'rgb(0, 44, 62)' }}
          >
            Prisijungti
          </button>
        </div>
      </header>

      <section className="flex-1 text-center" style={{ backgroundColor: 'rgb(173,216,230)' }}>
        <div className="max-w-6xl mx-auto px-4 py-16 lg:py-24">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Centralizuokite nuomos administravimą
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-600">
            Sutartys, sąskaitos, mokėjimai ir ataskaitos — viskas vienoje vietoje.
          </p>
          <div className="mt-6">
            <button
              onClick={() => navigate('/register')}
              className="px-6 py-3 rounded-xl bg-primary text-white hover:brightness-110"
              style={{ backgroundColor: 'rgb(0, 44, 62)' }}
            >
              Registruotis
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-4 py-10 lg:py-14 space-y-8">
          <div className="relative group transition-transform duration-500">
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-100 shadow-sm">
              {currentImage && (
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="w-full h-64 md:h-80 lg:h-96 object-cover transform transition-transform duration-700 group-hover:scale-[1.02]"
                />
              )}
            </div>

            {carouselImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSlide((prev) =>
                      prev === 0 ? carouselImages.length - 1 : prev - 1,
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 border border-gray-200 px-2.5 py-1.5 text-sm shadow-md hover:bg-white transition hover:-translate-x-0.5"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlide((prev) => (prev + 1) % carouselImages.length)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 border border-gray-200 px-2.5 py-1.5 text-sm shadow-md hover:bg-white transition hover:translate-x-0.5"
                >
                  ›
                </button>

                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                  {carouselImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSlide(idx)}
                      className={`h-2.5 w-2.5 rounded-full border transition-all ${
                        idx === slide
                          ? 'bg-[rgb(0,44,62)] border-[rgb(0,44,62)] scale-110'
                          : 'bg-white/80 border-gray-300 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="space-y-4">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold text-gray-900">
                Kodėl verta automatizuoti nuomą?
              </h3>
              <p className="mt-2 text-gray-600 max-w-3xl mx-auto md:mx-0">
                Sistemos tikslas – sumažinti popierizmo kiekį, supaprastinti nuomininkų
                komunikaciją ir padėti savininkams aiškiai matyti visus mokėjimus vienoje vietoje.
              </p>
            </div>

            <div className="grid gap-3 md:gap-4">
              {funFacts.map((item, idx) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 md:px-5 md:py-4 shadow-sm hover:shadow-md transition hover:-translate-y-0.5"
                  style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.06}s both` }}
                >
                  <div
                    className="mt-1 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: 'rgb(0, 44, 62)' }}
                  >
                    {item.value}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold text-gray-900">
                      {item.label}
                    </div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Susisiekite</h3>
            <p className="text-gray-600 mt-2">Atsakysime per 1 d.d.</p>
            <ul className="mt-3 text-gray-700 space-y-1">
              <li>El. paštas: support@example.com</li>
              <li>Telefonas: +370 600 00000</li>
              <li>Adresas: Kaunas, LT</li>
            </ul>
          </div>
          <form
            className="bg-gray-50 rounded-2xl p-6 border"
            style={{ backgroundColor: 'rgb(173,216,230)' }}
            onSubmit={(e) => {
              e.preventDefault()
              alert('Ačiū!')
            }}
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <input className="border rounded-lg p-3" placeholder="Vardas" required />
              <input
                className="border rounded-lg p-3"
                placeholder="El. paštas"
                type="email"
                required
              />
              <input className="border rounded-lg p-3 sm:col-span-2" placeholder="Tema" />
              <textarea
                className="border rounded-lg p-3 sm:col-span-2 h-28"
                placeholder="Žinutė"
                required
              />
            </div>
            <button
              className="mt-4 px-5 py-3 rounded-xl text-white"
              style={{ backgroundColor: 'rgb(0, 44, 62)' }}
            >
              Siųsti
            </button>
          </form>
        </div>
      </section>

      <section className="bg-gray-50 border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col items-center gap-3">
          <p className="text-sm text-gray-600">Sekite mus socialiniuose tinkluose</p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: 'rgb(0, 44, 62)' }}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
