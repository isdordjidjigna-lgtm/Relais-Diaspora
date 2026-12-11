import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Home,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { apiRequest } from '../../api/client'
import BrandSymbol from '../../components/BrandMark'

type RegisterProps = {
  embedded?: boolean
  onSwitchToLogin?: () => void
}

function Register({ embedded = false, onSwitchToLogin }: RegisterProps) {
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'client' | 'intervenant'>('client')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await apiRequest('/register', {
        method: 'POST',
        body: JSON.stringify({
          display_name: displayName,
          email,
          phone,
          password,
          role,
        }),
      })
      sessionStorage.setItem('pendingRole', role)
      navigate('/verification')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible de créer le compte.',
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1 h-12 w-full rounded-xl border border-bordure bg-white px-3 text-[15px] font-normal text-texte outline-none transition placeholder:text-discret focus:border-primaire focus:ring-4 focus:ring-primaire1'
  const Content = embedded ? 'section' : 'main'

  return (
    <div
      className={
        embedded
          ? 'welcome-auth-form'
          : 'min-h-screen bg-fond sm:flex sm:items-center sm:justify-center sm:px-4 sm:py-8'
      }
    >
      <div
        className={
          embedded
            ? 'welcome-auth-form__content'
            : 'mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-fond font-sans text-texte shadow-xl sm:min-h-0 sm:overflow-hidden sm:rounded-3xl'
        }
      >
        {!embedded && (
        <header className="bg-principal px-4 pb-6 pt-5 text-white">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Retour à la première page"
            className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft size={21} />
          </button>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white">
              <BrandSymbol className="h-7 w-9" />
            </div>
            <div>
              <p className="text-sm text-white/75">Relais Diaspora</p>
              <h1 className="text-xl font-semibold">Créer un compte</h1>
            </div>
          </div>
        </header>
        )}

        <Content
          className={
            embedded
              ? 'welcome-auth-form__section welcome-auth-form__section--register'
              : 'flex-1 space-y-5 px-4 py-6 sm:px-6'
          }
        >
          {embedded && onSwitchToLogin && (
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="welcome-auth-back-button"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              Retour à la connexion
            </button>
          )}

          <div className={embedded ? 'welcome-auth-form__intro' : ''}>
            <p className={embedded ? '' : 'text-lg font-semibold'}>
              Rejoignez Relais Diaspora.
            </p>
            <p className="mt-1 text-sm leading-6 text-texte2">
              Vos informations sont protégées.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className={embedded ? 'welcome-auth-fields' : 'space-y-4'}
          >
            <fieldset>
              <legend
                className={
                  embedded
                    ? 'welcome-auth-label mb-2'
                    : 'mb-2 text-sm font-semibold text-texte2'
                }
              >
                Je suis...
              </legend>
              <div
                className={
                  embedded
                    ? 'welcome-auth-role-switch'
                    : 'grid grid-cols-2 gap-2 rounded-xl bg-primaire1 p-1'
                }
              >
              {([
                ['client', 'Client'],
                ['intervenant', 'Intervenant'],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={role === value}
                  onClick={() => setRole(value)}
                  className={
                    embedded
                      ? `welcome-auth-role-option ${
                          role === value ? 'is-active' : ''
                        }`
                      : `h-10 rounded-lg text-sm font-semibold transition ${
                          role === value
                            ? 'bg-white text-primaire shadow-sm'
                            : 'text-texte2 hover:text-texte'
                        }`
                  }
                >
                  {label}
                </button>
              ))}
              </div>
            </fieldset>

            <label
              className={
                embedded
                  ? 'welcome-auth-label'
                  : 'block text-sm font-semibold text-texte2'
              }
            >
              Nom complet
              <span className="relative block">
                <UserRound
                  aria-hidden="true"
                  size={18}
                  className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                    embedded ? 'welcome-auth-icon' : 'text-discret'
                  }`}
                />
                <input
                  autoComplete="name"
                  required
                  value={displayName}
                  onChange={event => setDisplayName(event.target.value)}
                  placeholder="Ex. : Akouvi Kossi"
                  className={`${inputClass} pl-10 ${
                    embedded ? 'welcome-auth-input' : ''
                  }`}
                />
              </span>
            </label>

            <label
              className={
                embedded
                  ? 'welcome-auth-label'
                  : 'block text-sm font-semibold text-texte2'
              }
            >
              Adresse e-mail
              <span className="relative block">
                <Mail
                  aria-hidden="true"
                  size={18}
                  className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                    embedded ? 'welcome-auth-icon' : 'text-discret'
                  }`}
                />
                <input
                  autoComplete="email"
                  required
                  type="email"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="exemple@email.com"
                  className={`${inputClass} pl-10 ${
                    embedded ? 'welcome-auth-input' : ''
                  }`}
                />
              </span>
            </label>

            <label
              className={
                embedded
                  ? 'welcome-auth-label'
                  : 'block text-sm font-semibold text-texte2'
              }
            >
              Téléphone
              <span className="relative block">
                <Phone
                  aria-hidden="true"
                  size={18}
                  className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                    embedded ? 'welcome-auth-icon' : 'text-discret'
                  }`}
                />
                <input
                  autoComplete="tel"
                  required
                  type="tel"
                  value={phone}
                  onChange={event => setPhone(event.target.value)}
                  placeholder="+228 90 00 00 00"
                  className={`${inputClass} pl-10 ${
                    embedded ? 'welcome-auth-input' : ''
                  }`}
                />
              </span>
            </label>

            <label
              className={
                embedded
                  ? 'welcome-auth-label'
                  : 'block text-sm font-semibold text-texte2'
              }
            >
              Mot de passe
              <span className="relative block">
                <LockKeyhole
                  aria-hidden="true"
                  size={18}
                  className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                    embedded ? 'welcome-auth-icon' : 'text-discret'
                  }`}
                />
                <input
                  autoComplete="new-password"
                  required
                  minLength={8}
                  type="password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  placeholder="8 caractères minimum"
                  className={`${inputClass} pl-10 ${
                    embedded ? 'welcome-auth-input' : ''
                  }`}
                />
              </span>
              <span
                className={
                  embedded
                    ? 'welcome-auth-helper'
                    : 'mt-1 block text-xs font-normal text-discret'
                }
              >
                Utilisez au moins 8 caractères.
              </span>
            </label>

            {error && (
              <p
                role="alert"
                className={
                  embedded
                    ? 'welcome-auth-error'
                    : 'rounded-xl bg-danger1 px-4 py-3 text-sm text-danger'
                }
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={
                embedded
                  ? 'welcome-auth-submit'
                  : 'h-12 w-full rounded-xl bg-bouton text-base font-semibold text-white shadow-sm transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaire disabled:cursor-not-allowed disabled:bg-none disabled:bg-doux disabled:text-discret'
              }
            >
              {loading ? 'Création du compte...' : 'Créer mon compte'}
            </button>
          </form>

          <p className={embedded ? 'welcome-auth-form__switch' : 'text-center text-sm text-texte2'}>
            Déjà inscrit ?{' '}
            {embedded && onSwitchToLogin ? (
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="welcome-auth-text-button"
              >
                Se connecter
              </button>
            ) : (
              <Link
                to="/connexion"
                className="font-semibold text-primaire underline-offset-4 hover:underline"
              >
                Se connecter
              </Link>
            )}
          </p>
          {embedded && (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="welcome-auth-home-button"
            >
              <Home size={17} aria-hidden="true" />
              Retour à la première page
            </button>
          )}
        </Content>

        {!embedded && (
        <footer className="welcome-register-page-footer">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="welcome-register-home-button"
            aria-label="Retour à la première page"
          >
            <Home size={21} aria-hidden="true" />
            <span>Première page</span>
          </button>
          <div className="flex items-center justify-center gap-2 px-2 text-center text-xs text-discret">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>
              Vos coordonnées restent privées : elles ne sont jamais visibles par
              les autres utilisateurs.
            </span>
          </div>
        </footer>
        )}
      </div>
    </div>
  )
}

export default Register