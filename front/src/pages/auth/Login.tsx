import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { apiRequest } from '../../api/client'
import type { components } from '../../api/types'
import BrandSymbol from '../../components/BrandMark'

type LoginProps = {
  embedded?: boolean
  onSwitchToRegister?: () => void
}

function Login({ embedded = false, onSwitchToRegister }: LoginProps) {
  const navigate = useNavigate()
  const [rememberMe, setRememberMe] = useState(
    () => localStorage.getItem('rememberMe') === 'true',
  )
  const [email, setEmail] = useState(() =>
    localStorage.getItem('rememberMe') === 'true'
      ? (localStorage.getItem('rememberedEmail') ?? '')
      : '',
  )
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await apiRequest<{
        token?: string
        user?: components['schemas']['User']
      }>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })

      if (!data.token) {
        throw new Error('Le serveur n’a pas retourné de token.')
      }

      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true')
        localStorage.setItem('rememberedEmail', email)
      } else {
        localStorage.removeItem('rememberMe')
        localStorage.removeItem('rememberedEmail')
      }

      localStorage.setItem('token', data.token)
      const role = data.user?.role ?? sessionStorage.getItem('pendingRole')
      if (role) {
        localStorage.setItem('role', role)
        sessionStorage.removeItem('pendingRole')
      }
      navigate(
        role === 'intervenant'
          ? '/intervenant/profil'
          : role === 'responsable' || role === 'administrateur'
            ? '/backoffice/intervenants/valider'
            : '/accueil',
        { replace: true },
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible de se connecter au serveur.',
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'h-12 w-full rounded-xl border border-bordure bg-white pl-11 pr-4 text-sm text-texte outline-none transition placeholder:text-discret focus:border-primaire focus:ring-4 focus:ring-primaire1'
  const Shell = embedded ? 'div' : 'main'

  return (
    <Shell
      className={
        embedded
          ? 'welcome-auth-form'
          : 'min-h-dvh bg-fond sm:flex sm:items-center sm:justify-center sm:px-5 sm:py-8'
      }
    >
      <div
        className={
          embedded
            ? 'welcome-auth-form__content'
            : 'mx-auto flex min-h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-fond shadow-xl sm:min-h-[min(900px,calc(100dvh-4rem))] sm:rounded-[2rem]'
        }
      >
        {!embedded && (
        <header className="relative min-h-[285px] overflow-hidden bg-principal px-7 pb-12 pt-12 text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[34px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -right-12 h-56 w-56 rounded-full bg-white/10" />
          <div className="relative">
            <div className="mb-5 flex h-16 w-20 items-center justify-center rounded-3xl bg-white shadow-md">
              <BrandSymbol className="h-10 w-14" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Bon retour</h1>
            <p className="mt-1 text-base text-white/85">
              Connectez-vous pour suivre vos demandes.
            </p>
          </div>
        </header>
        )}

        <section
          className={
            embedded
              ? 'welcome-auth-form__section'
              : '-mt-7 flex flex-1 flex-col rounded-t-[2rem] bg-white px-6 pb-6 pt-8 sm:px-8'
          }
        >
          <form
            onSubmit={handleSubmit}
            className={embedded ? 'welcome-auth-fields' : 'space-y-5'}
          >
            <label
              className={
                embedded
                  ? 'welcome-auth-label'
                  : 'block text-sm font-semibold text-texte'
              }
            >
              Adresse e-mail
              <span className="relative mt-2 block">
                <Mail
                  aria-hidden="true"
                  className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                    embedded ? 'welcome-auth-icon' : 'text-discret'
                  }`}
                  size={19}
                />
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="nom@exemple.com"
                  className={`${inputClass} ${
                    embedded ? 'welcome-auth-input' : ''
                  }`}
                />
              </span>
            </label>

            <label
              className={
                embedded
                  ? 'welcome-auth-label'
                  : 'block text-sm font-semibold text-texte'
              }
            >
              Mot de passe
              <span className="relative mt-2 block">
                <Lock
                  aria-hidden="true"
                  className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                    embedded ? 'welcome-auth-icon' : 'text-discret'
                  }`}
                  size={19}
                />
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} ${
                    embedded ? 'welcome-auth-input' : ''
                  }`}
                />
                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  }
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(value => !value)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 ${
                    embedded
                      ? 'welcome-auth-icon-button'
                      : 'text-discret hover:text-texte'
                  }`}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>

            {embedded && (
              <div className="welcome-auth-options">
                <label className="welcome-auth-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={event => setRememberMe(event.target.checked)}
                  />
                  <span>Se souvenir de moi</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setError(
                      'La réinitialisation du mot de passe n’est pas disponible dans cette démonstration.',
                    )
                  }
                  className="welcome-auth-text-button"
                >
                  Mot de passe oublié ?
                </button>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className={
                  embedded
                    ? 'welcome-auth-error'
                    : 'rounded-xl bg-danger1 p-3 text-sm text-danger'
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
                  : 'h-12 w-full rounded-xl bg-bouton px-5 text-sm font-bold text-white shadow-lg shadow-fonce/15 transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaire disabled:cursor-not-allowed disabled:opacity-50'
              }
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          {!embedded && (
            <button
              type="button"
              onClick={() =>
                setError(
                  'La réinitialisation du mot de passe n’est pas disponible dans cette démonstration.',
                )
              }
              className="mt-4 self-center text-xs font-medium text-primaire"
            >
              Mot de passe oublié ?
            </button>
          )}

          <div
            className={
              embedded
                ? 'welcome-auth-form__footer'
                : 'mt-auto pt-8'
            }
          >
            {!embedded && (
              <p className="text-center text-[11px] leading-4 text-discret">
                Démonstration : aucun paiement réel et aucune donnée personnelle
                réelle.
              </p>
            )}
            <p className={embedded ? 'welcome-auth-form__switch' : 'mt-5 text-center text-sm text-texte2'}>
              Nouveau sur Relais Diaspora ?{' '}
              {embedded && onSwitchToRegister ? (
                <button
                  type="button"
                  onClick={onSwitchToRegister}
                  className="welcome-auth-text-button"
                >
                  Créer un compte
                </button>
              ) : (
                <Link
                  to="/inscription"
                  className="font-bold text-primaire underline-offset-4 hover:underline"
                >
                  Créer un compte
                </Link>
              )}
            </p>
          </div>
        </section>
      </div>
    </Shell>
  )
}

export default Login
