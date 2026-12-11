import { useRef, useState, type PointerEvent } from 'react'
import { LockKeyhole, ShieldCheck, UserRoundPlus } from 'lucide-react'
import BrandSymbol from '../components/BrandMark'
import Login from './auth/Login'
import Register from './auth/Register'
import './Welcome.css'

type AuthMode = 'login' | 'register'

function LampIllustration({
  onToggleMode,
  mode,
}: {
  onToggleMode: () => void
  mode: AuthMode
}) {
  const pullStart = useRef<number | null>(null)
  const suppressClick = useRef(false)
  const [pullOffset, setPullOffset] = useState(0)
  const [isPulling, setIsPulling] = useState(false)

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    pullStart.current = event.clientY
    suppressClick.current = false
    setIsPulling(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (pullStart.current === null) return

    setPullOffset(
      Math.min(54, Math.max(0, event.clientY - pullStart.current)),
    )
  }

  function finishPull(event: PointerEvent<HTMLButtonElement>) {
    if (pullStart.current === null) return

    const pulledDown = event.clientY - pullStart.current >= 24
    if (pulledDown) {
      suppressClick.current = true
      onToggleMode()
      window.setTimeout(() => {
        suppressClick.current = false
      }, 0)
    }

    pullStart.current = null
    setPullOffset(0)
    setIsPulling(false)
  }

  function cancelPull() {
    pullStart.current = null
    setPullOffset(0)
    setIsPulling(false)
  }

  function handleClick() {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }

    onToggleMode()
  }

  return (
    <div className="welcome-lamp-stage">
      <svg
        aria-hidden="true"
        className="welcome-lamp-art"
        viewBox="0 0 360 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="lamp-glow" cx="0" cy="0" r="1" gradientTransform="matrix(0 185 -166 0 204 222)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#15F6FF" stopOpacity=".5" />
            <stop offset="1" stopColor="#15F6FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lamp-metal" x1="79" y1="96" x2="263" y2="247" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0A2936" />
            <stop offset=".48" stopColor="#135364" />
            <stop offset="1" stopColor="#071923" />
          </linearGradient>
          <linearGradient id="lamp-arm" x1="111" y1="184" x2="79" y2="534" gradientUnits="userSpaceOnUse">
            <stop stopColor="#28DCE8" />
            <stop offset=".5" stopColor="#0D758B" />
            <stop offset="1" stopColor="#092B3A" />
          </linearGradient>
          <linearGradient id="lamp-base" x1="67" y1="542" x2="262" y2="584" gradientUnits="userSpaceOnUse">
            <stop stopColor="#06212E" />
            <stop offset=".5" stopColor="#148194" />
            <stop offset="1" stopColor="#04141E" />
          </linearGradient>
          <filter id="lamp-blur" x="-80" y="-80" width="520" height="760" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>

        <ellipse cx="198" cy="248" rx="151" ry="180" fill="url(#lamp-glow)" filter="url(#lamp-blur)" />
        <path d="M0 548C79 527 262 531 360 550V620H0V548Z" fill="#041923" fillOpacity=".72" />
        <path d="M0 550C84 531 271 536 360 554" stroke="#1B7583" strokeOpacity=".55" strokeWidth="2" />
        <ellipse cx="164" cy="561" rx="97" ry="21" fill="url(#lamp-base)" />
        <path d="M67 559C70 574 109 586 164 586C219 586 257 574 261 559L252 578C227 594 105 596 77 578L67 559Z" fill="#092A37" stroke="#26A8B6" strokeOpacity=".6" strokeWidth="2" />

        <path d="M151 551L94 332L156 174L206 137" stroke="#03131D" strokeWidth="24" strokeLinecap="round" />
        <path d="M151 551L94 332L156 174L206 137" stroke="url(#lamp-arm)" strokeWidth="15" strokeLinecap="round" />
        <path d="M147 541L92 332L154 176" stroke="#6DECF2" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="94" cy="332" r="19" fill="#0B3B4A" stroke="#20D2DE" strokeWidth="4" />
        <circle cx="94" cy="332" r="6" fill="#071C27" />
        <circle cx="156" cy="174" r="17" fill="#0B3B4A" stroke="#20D2DE" strokeWidth="4" />
        <circle cx="156" cy="174" r="5" fill="#071C27" />
        <circle cx="151" cy="551" r="12" fill="#0C4C5A" stroke="#20D2DE" strokeWidth="3" />

        <path d="M112 108C117 70 144 47 181 45L214 44C240 44 257 63 266 91L298 187C302 199 296 211 284 216C241 233 165 248 122 236C109 232 103 220 107 207L126 145L112 108Z" fill="url(#lamp-metal)" stroke="#29B9C9" strokeWidth="2.5" />
        <path d="M119 204C150 226 240 218 293 187L299 198C306 213 294 225 280 231C230 251 158 258 119 242C105 236 101 223 107 210L112 198L119 204Z" fill="#041923" stroke="#36DCE7" strokeWidth="3" />
        <path d="M133 210C162 225 235 220 278 199C268 222 244 236 205 241C172 245 143 240 128 229C122 224 125 215 133 210Z" fill="#C5FFFF" />
        <ellipse cx="201" cy="218" rx="69" ry="16" fill="#E8FFFF" fillOpacity=".82" filter="url(#lamp-blur)" />
        <path d="M152 63C164 46 184 38 205 41L223 44L231 82L146 87L152 63Z" fill="#06212D" stroke="#1493A5" strokeWidth="2" />
        <path d="M162 55C174 46 190 44 203 46" stroke="#37D8E4" strokeOpacity=".62" strokeWidth="2" strokeLinecap="round" />

        <path d="M240 238C242 276 241 326 244 383C245 397 246 411 246 428" stroke="#D3FFFF" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 5" />
        <path d="M240 244C242 291 242 345 245 393" stroke="#0BDDE8" strokeOpacity=".55" strokeWidth="1" />
        <path d="M223 274L240 299L257 274" stroke="#10DCE8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M240 264V296" stroke="#10DCE8" strokeWidth="6" strokeLinecap="round" />

        <path d="M31 538C43 513 58 492 72 476M49 540C63 519 79 505 96 497M33 522C20 506 14 491 13 475M53 519C44 497 42 478 46 461" stroke="#167A61" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="21" cy="481" rx="7" ry="15" transform="rotate(-37 21 481)" fill="#23A779" />
        <ellipse cx="45" cy="464" rx="7" ry="15" transform="rotate(10 45 464)" fill="#35B986" />
        <ellipse cx="67" cy="480" rx="7" ry="16" transform="rotate(48 67 480)" fill="#20966D" />
        <ellipse cx="79" cy="500" rx="7" ry="15" transform="rotate(58 79 500)" fill="#34B780" />
        <ellipse cx="39" cy="508" rx="7" ry="14" transform="rotate(-51 39 508)" fill="#2DAA76" />
      </svg>

      <button
        type="button"
        aria-label={
          mode === 'login'
            ? 'Tirer la corde pour ouvrir l’inscription'
            : 'Tirer la corde pour revenir à la connexion'
        }
        aria-describedby="welcome-cord-help"
        className={`welcome-cord-handle ${isPulling ? 'is-pulling' : ''}`}
        style={{
          transform: `translate(-50%, calc(-50% + ${pullOffset}px))`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPull}
        onPointerCancel={cancelPull}
        onClick={handleClick}
      >
        <span aria-hidden="true" />
      </button>
      <p className="welcome-cord-help" id="welcome-cord-help">
        {(mode === 'login'
          ? ['Tirez', 'pour', 'vous', 'inscrire']
          : ['Tirez', 'pour', 'vous', 'connecter']
        ).map((word, index) => (
          <span
            className="welcome-cord-word"
            style={{ animationDelay: `${index * 700}ms` }}
            key={word}
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  )
}

function Welcome() {
  const [mode, setMode] = useState<AuthMode>('login')
  const toggleMode = () => setMode(current => current === 'login' ? 'register' : 'login')

  return (
    <main className="welcome-page">
      <div className="welcome-shell">
        <LampIllustration mode={mode} onToggleMode={toggleMode} />

        <section className="welcome-brand" aria-label="Relais Diaspora">
          <BrandSymbol tone="light" className="welcome-brand__symbol" />
          <p className="welcome-brand__name">
            <span>RELAIS</span>
            <span>DIASPORA</span>
          </p>
          <p className="welcome-brand__motto">
            CONNEXION <i /> SOUTIEN <i /> INITIATIVE
          </p>
          <div className="welcome-brand__rule" />
          <h1>
            Vos proches au pays,
            <br />
            servis en toute <span>confiance</span>
          </h1>
          <p className="welcome-brand__description">
            Un relais sûr entre la diaspora et ceux qui vous sont chers.
          </p>
        </section>

        <section
          className={`welcome-auth-panel ${
            mode === 'register' ? 'is-register' : ''
          }`}
          aria-label={mode === 'login' ? 'Connexion' : 'Inscription'}
        >
          <div
            className="welcome-auth-tabs"
            role="tablist"
            aria-label="Choisir une action"
          >
            <button
              type="button"
              id="welcome-tab-login"
              role="tab"
              aria-selected={mode === 'login'}
              aria-controls="welcome-auth-content"
              className={mode === 'login' ? 'is-active' : ''}
              onClick={() => setMode('login')}
            >
              <LockKeyhole size={20} aria-hidden="true" />
              Connexion
            </button>
            <button
              type="button"
              id="welcome-tab-register"
              role="tab"
              aria-selected={mode === 'register'}
              aria-controls="welcome-auth-content"
              className={mode === 'register' ? 'is-active' : ''}
              onClick={() => setMode('register')}
            >
              <UserRoundPlus size={20} aria-hidden="true" />
              Inscription
            </button>
          </div>

          <header className="welcome-auth-heading">
            <h2>{mode === 'login' ? 'Bienvenue !' : 'Rejoignez-nous !'}</h2>
            <p>
              {mode === 'login'
                ? 'Connectez-vous à votre compte'
                : 'Créez votre compte Relais Diaspora'}
            </p>
          </header>

          <div
            className="welcome-auth-content"
            id="welcome-auth-content"
            role="tabpanel"
            aria-labelledby={
              mode === 'login' ? 'welcome-tab-login' : 'welcome-tab-register'
            }
            key={mode}
          >
            {mode === 'login' ? (
              <Login
                embedded
                onSwitchToRegister={() => setMode('register')}
              />
            ) : (
              <Register
                embedded
                onSwitchToLogin={() => setMode('login')}
              />
            )}
          </div>

          <div className="welcome-auth-security">
            <ShieldCheck size={19} aria-hidden="true" />
            <span>Vos données sont sécurisées</span>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Welcome
