import { useNavigate } from 'react-router-dom'
import './SignUpPage.css'

const SignUpPage = () => {
  const navigate = useNavigate()

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white overflow-x-hidden antialiased">
      <div className="relative min-h-screen w-full flex items-center justify-center p-4">
        <div className="relative flex w-full max-w-[1100px] rounded-2xl border border-border-dark shadow-2xl overflow-hidden">
        {/* Left marketing panel */}
        <div className="hidden lg:flex flex-1 relative bg-surface-dark items-center justify-center overflow-hidden border-r border-border-dark">
          <div className="absolute inset-0 z-0">
            <img
              className="h-full w-full object-cover opacity-30 mix-blend-color-dodge"
              data-alt="Abstract deep purple digital waves representing smooth data flow"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOAFoLHUw5BGBwrrWEB3vL26m8zSYUynO0VY5tAYr-y2s55nUagXRDrtPYgejT24LH6mi7mI0GWm66W-K1SfDQkFL0Cyi4nYYQIbLMROA5n4M7JgWDSprpYZe-mEwikeGRzM9oaCk6N8JLolVexKjcHmqANftzida73yLAkXH6jh928Kzny9d9_cyOG797s8wd_nl7epdu9Wjl9vTIM37mcJqeuoSI6bl1yitaFXUjKz51ptQnJCrnkFujFBaUl5OAiaJog2iFMHJ6"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-primary/20"></div>
          </div>
          <div className="relative z-10 p-16 max-w-xl">
            <div className="mb-10 inline-flex items-center gap-4">
              <div className="size-14 text-white p-3 bg-primary/20 rounded-xl border border-primary/30 backdrop-blur-md shadow-lg shadow-primary/20">
                <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Allora</h1>
            </div>
            <h2 className="text-5xl font-black leading-[1.1] mb-6 tracking-tight">
              Collaboration <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a792c9] to-white">
                reimagined.
              </span>
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="text-lg font-semibold text-white">Unified Workspace</p>
                  <p className="text-text-secondary">Bring your team, tasks, and tools into one seamless interface.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="text-lg font-semibold text-white">Real-time Sync</p>
                  <p className="text-text-secondary">
                    Changes reflect instantly across all devices and team members.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 bg-background-dark relative overflow-y-auto max-h-[700px]">
          <div className="w-full max-w-[440px] flex flex-col my-auto">
            <div className="flex lg:hidden justify-center mb-8">
              <div className="flex items-center gap-3">
                <div className="size-8 text-white">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                <span className="text-xl font-bold">Allora</span>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-2 mb-8">
              <div className="relative mb-2">
                <div className="size-20 rounded-full bg-surface-dark border-4 border-input-border text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-primary/10 transition-all duration-300">
                  <span className="bg-gradient-to-br from-white to-text-secondary bg-clip-text text-transparent">JS</span>
                </div>
                <div className="absolute -bottom-1 -right-1 bg-primary text-white rounded-full p-1.5 border-4 border-background-dark flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px] leading-none">edit</span>
                </div>
              </div>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.033em] text-white">
                Create your account
              </h2>
              <p className="text-text-secondary text-base font-normal">Start your collaborative journey today.</p>
            </div>

            <form className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <label className="flex flex-col gap-2 w-full">
                  <p className="text-white text-sm font-medium leading-normal">First Name</p>
                  <input
                    className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-input-border bg-surface-dark focus:border-primary h-12 placeholder:text-text-secondary/50 px-4 text-base font-normal leading-normal transition-all"
                    placeholder="Jane"
                    type="text"
                    defaultValue="Jane"
                  />
                </label>
                <label className="flex flex-col gap-2 w-full">
                  <p className="text-white text-sm font-medium leading-normal">Last Name</p>
                  <input
                    className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-input-border bg-surface-dark focus:border-primary h-12 placeholder:text-text-secondary/50 px-4 text-base font-normal leading-normal transition-all"
                    placeholder="Smith"
                    type="text"
                    defaultValue="Smith"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <p className="text-white text-sm font-medium leading-normal">Email Address</p>
                <div className="relative">
                  <input
                    className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-input-border bg-surface-dark focus:border-primary h-12 placeholder:text-text-secondary/50 px-4 text-base font-normal leading-normal transition-all"
                    placeholder="name@company.com"
                    type="email"
                    defaultValue="jane.smith@example.com"
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">
                    mail
                  </span>
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <p className="text-white text-sm font-medium leading-normal">Password</p>
                <div className="relative flex w-full flex-1 items-stretch rounded-lg">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-input-border bg-surface-dark focus:border-primary h-12 placeholder:text-text-secondary/50 px-4 pr-12 text-base font-normal leading-normal transition-all"
                    placeholder="Create a password"
                    type="password"
                    defaultValue="Password123"
                  />
                  <div className="absolute right-0 top-0 h-full flex items-center pr-3 z-10 cursor-pointer text-text-secondary hover:text-white transition-colors">
                    <span className="material-symbols-outlined" data-icon="visibility">
                      visibility
                    </span>
                  </div>
                </div>
                <div className="mt-1 space-y-2 p-3 bg-surface-dark/50 rounded-lg border border-input-border/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-text-secondary">Password Strength</span>
                    <span className="text-xs font-bold text-green-400">Strong</span>
                  </div>
                  <div className="flex gap-1.5 h-1.5 w-full">
                    <div className="flex-1 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                    <div className="flex-1 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                    <div className="flex-1 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                    <div className="flex-1 rounded-full bg-input-border/50"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-y-1 gap-x-2 pt-1">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px] text-green-500 font-bold">check</span>
                      <span className="text-xs text-white/80">8+ Characters</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px] text-green-500 font-bold">check</span>
                      <span className="text-xs text-white/80">One number</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px] text-text-secondary">close</span>
                      <span className="text-xs text-text-secondary">One symbol</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px] text-green-500 font-bold">check</span>
                      <span className="text-xs text-white/80">Mixed case</span>
                    </div>
                  </div>
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <p className="text-white text-sm font-medium leading-normal">Confirm Password</p>
                <div className="relative flex w-full flex-1 items-stretch rounded-lg">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-input-border bg-surface-dark focus:border-primary h-12 placeholder:text-text-secondary/50 px-4 text-base font-normal leading-normal transition-all"
                    placeholder="Re-enter password"
                    type="password"
                  />
                </div>
              </label>

              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary hover:bg-[#5510c4] text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-[0.99] mt-2"
                onClick={() => navigate('/onboarding/template')}
              >
                <span className="truncate">Create Account</span>
              </button>
            </form>

            <div className="relative py-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-input-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background-dark px-4 text-text-secondary">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                aria-label="Sign in with Google"
                className="flex items-center justify-center h-12 rounded-lg bg-surface-dark border border-input-border hover:bg-input-border/50 hover:border-text-secondary/50 transition-all group"
              >
                <svg
                  aria-hidden="true"
                  className="size-5 transition-transform group-hover:scale-110"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  ></path>
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  ></path>
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  ></path>
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  ></path>
                </svg>
              </button>
              <button
                aria-label="Sign in with Microsoft"
                className="flex items-center justify-center h-12 rounded-lg bg-surface-dark border border-input-border hover:bg-input-border/50 hover:border-text-secondary/50 transition-all group"
              >
                <svg
                  aria-hidden="true"
                  className="size-5 transition-transform group-hover:scale-110"
                  viewBox="0 0 23 23"
                >
                  <path d="M1 1h10v10H1z" fill="#f25022"></path>
                  <path d="M12 1h10v10H12z" fill="#7fba00"></path>
                  <path d="M1 12h10v10H1z" fill="#00a4ef"></path>
                  <path d="M12 12h10v10H12z" fill="#ffb900"></path>
                </svg>
              </button>
              <button
                aria-label="Sign in with Apple"
                className="flex items-center justify-center h-12 rounded-lg bg-surface-dark border border-input-border hover:bg-input-border/50 hover:border-text-secondary/50 transition-all group"
              >
                <svg
                  aria-hidden="true"
                  className="size-5 transition-transform group-hover:scale-110 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
                </svg>
              </button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-text-secondary text-sm">
                Already have an account?
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="text-primary hover:text-white font-bold ml-1 transition-colors underline-offset-4 hover:underline"
                >
                  Log In
                </button>
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage


