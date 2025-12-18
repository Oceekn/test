import { useNavigate } from 'react-router-dom'
import './OnboardingConfigurePage.css'

const OnboardingConfigurePage = () => {
  const navigate = useNavigate()

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display antialiased min-h-screen flex flex-col selection:bg-primary selection:text-white">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-border-dark px-6 lg:px-10 py-4 bg-white dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="size-8 text-primary">
            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">Allora</h2>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <div className="size-8 rounded-full bg-surface-dark border border-border-dark flex items-center justify-center text-text-secondary">
            <span className="material-symbols-outlined text-sm">person</span>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start py-8 px-4 sm:px-8">
        <div className="w-full max-w-[800px] flex flex-col gap-8">
          {/* Progress */}
          <div className="flex flex-col gap-3 w-full max-w-lg mx-auto">
            <div className="flex gap-6 justify-between items-end">
              <p className="text-text-secondary text-sm font-medium leading-normal">Étape 3 sur 4</p>
              <p className="text-primary text-sm font-bold leading-normal">75%</p>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-border-dark overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                style={{ width: '75%' }}
              ></div>
            </div>
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-3 text-center items-center py-2">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white max-w-3xl">
              Configurez votre espace.
            </h1>
            <p className="text-slate-500 dark:text-text-secondary text-base md:text-lg font-normal leading-normal max-w-xl">
              Définissez l&apos;identité de votre organisation et invitez vos collaborateurs clés.
            </p>
          </div>

          {/* Card */}
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-border-dark p-6 md:p-8 shadow-sm">
            <form className="flex flex-col gap-8">
              {/* Organisation details */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">business</span>
                    Détails de l&apos;organisation
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-text-secondary">
                    Ces informations seront visibles par tous les membres.
                  </p>
                </div>

                <div className="grid gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-sm font-bold text-slate-700 dark:text-slate-200"
                      htmlFor="orgName"
                    >
                      Nom de l&apos;organisation <span className="text-primary">*</span>
                    </label>
                    <input
                      id="orgName"
                      type="text"
                      required
                      placeholder="Ex: Acme Corp, Studio Créatif..."
                      className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary dark:border-border-dark dark:bg-[#181221] dark:text-white shadow-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      className="text-sm font-bold text-slate-700 dark:text-slate-200"
                      htmlFor="orgDesc"
                    >
                      Description{' '}
                      <span className="text-xs font-normal text-slate-400 dark:text-text-secondary ml-1">
                        (Optionnel)
                      </span>
                    </label>
                    <textarea
                      id="orgDesc"
                      rows={3}
                      placeholder="Décrivez brièvement votre activité ou la mission de votre équipe..."
                      className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary dark:border-border-dark dark:bg-[#181221] dark:text-white shadow-sm resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              <hr className="border-slate-100 dark:border-border-dark" />

              {/* Members */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">group_add</span>
                    Ajouter des membres
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-text-secondary">
                    Invitez vos collègues à rejoindre l&apos;espace de travail.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-background-dark/50 p-4 rounded-xl border border-slate-200 dark:border-border-dark flex flex-col sm:flex-row gap-3 items-end sm:items-center">
                  <div className="flex-grow w-full">
                    <label className="sr-only" htmlFor="inviteEmail">
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-slate-400 text-[20px]">mail</span>
                      </div>
                      <input
                        id="inviteEmail"
                        type="email"
                        placeholder="collegue@exemple.com"
                        className="pl-10 w-full rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-border-dark dark:bg-[#181221] dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="w-full sm:w-40">
                    <label className="sr-only" htmlFor="inviteRole">
                      Rôle
                    </label>
                    <select
                      id="inviteRole"
                      className="w-full rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-border-dark dark:bg-[#181221] dark:text-white"
                    >
                      <option value="member">Member</option>
                      <option value="admin">Admin</option>
                      <option value="owner">Owner</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="w-full sm:w-auto px-4 py-2 bg-white dark:bg-[#322745] border border-slate-300 dark:border-border-dark text-slate-700 dark:text-white font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-[#3d3155] transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    <span className="sm:hidden">Ajouter</span>
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">
                    En attente (2)
                  </h4>

                  {/* Member 1 */}
                  <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-border-dark bg-white dark:bg-[#1f182a] group">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                        SM
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900 dark:text-white">
                          sophie.martin@exemple.com
                        </span>
                        <span className="text-xs text-text-secondary">Admin</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                        En attente
                      </span>
                      <button
                        type="button"
                        className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                  </div>

                  {/* Member 2 */}
                  <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-border-dark bg-white dark:bg-[#1f182a] group">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white text-xs font-bold">
                        TD
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900 dark:text-white">
                          thomas.dubois@exemple.com
                        </span>
                        <span className="text-xs text-text-secondary">Member</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                        En attente
                      </span>
                      <button
                        type="button"
                        className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="flex justify-center -mt-2 mb-4">
            <button
              type="button"
              className="text-sm font-medium text-text-secondary hover:text-primary transition-colors flex items-center gap-1 opacity-70 hover:opacity-100"
              onClick={() => navigate('/onboarding/ready')}
            >
              Configurer les équipes plus tard
            </button>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-slate-200 dark:border-border-dark bg-white dark:bg-background-dark/80 backdrop-blur-md sticky bottom-0 z-50 py-4 px-6 lg:px-40">
        <div className="max-w-[960px] mx-auto flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
          <button
            type="button"
            className="w-full sm:w-auto min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 border border-transparent text-slate-600 dark:text-text-secondary bg-transparent hover:bg-slate-100 dark:hover:bg-surface-dark text-base font-bold leading-normal tracking-[0.015em] transition-colors"
            onClick={() => navigate('/onboarding/template')}
          >
            Retour
          </button>
          <button
            type="button"
            className="w-full sm:w-auto min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 text-base font-bold leading-normal tracking-[0.015em] transition-all transform active:scale-95 flex gap-2"
            onClick={() => navigate('/onboarding/ready')}
          >
            <span>Continuer</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  )
}

export default OnboardingConfigurePage


