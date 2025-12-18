import { useNavigate } from 'react-router-dom'
import './LoginPage.css'

const LoginPage = () => {
  const navigate = useNavigate()
  return (
    <div className="bg-background-light dark:bg-background-dark font-display flex items-center justify-center min-h-screen p-4 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px]"
          data-alt="Abstract purple gradient blob"
        ></div>
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#483762]/20 rounded-full blur-[100px]"
          data-alt="Abstract dark purple gradient blob"
        ></div>
      </div>

      <input id="auth-toggle" type="checkbox" className="hidden" />

      <div className="auth-wrapper relative bg-surface-dark rounded-2xl shadow-2xl w-full max-w-[1000px] min-h-[640px] overflow-hidden flex flex-row border border-border-dark">
        {/* Sign Up */}
        <div className="sign-up-container absolute top-0 left-0 h-full w-full md:w-1/2 flex flex-col items-center justify-center px-8 md:px-12 py-10 transition-all duration-600 bg-surface-dark z-10">
          <h2 className="text-3xl font-bold text-white mb-6">Create Account</h2>

          <div className="flex gap-4 mb-4">
            <button
              aria-label="Sign up with Google"
              className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center hover:bg-border-dark transition-colors bg-white"
            >
              {/* Google icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
              aria-label="Sign up with Microsoft"
              className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center hover:bg-border-dark transition-colors bg-white/5"
            >
              <svg className="w-5 h-5" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1h10v10H1z" fill="#f35325"></path>
                <path d="M12 1h10v10H12z" fill="#81bc06"></path>
                <path d="M1 12h10v10H1z" fill="#05a6f0"></path>
                <path d="M12 12h10v10H12z" fill="#ffba08"></path>
              </svg>
            </button>
            <button
              aria-label="Sign up with Apple"
              className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-white hover:bg-border-dark transition-colors bg-white/5"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
              </svg>
            </button>
          </div>

          <p className="text-text-muted text-xs mb-6">or use your email for registration</p>

          <form className="w-full flex flex-col gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg">
                person
              </span>
              <input
                className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                placeholder="Name"
                type="text"
              />
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg">
                mail
              </span>
              <input
                className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                placeholder="Email"
                type="email"
              />
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg">
                lock
              </span>
              <input
                className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                placeholder="Password"
                type="password"
              />
            </div>

            <div className="w-full flex gap-1 mt-1">
              <div className="h-1 flex-1 rounded-full bg-green-500"></div>
              <div className="h-1 flex-1 rounded-full bg-green-500"></div>
              <div className="h-1 flex-1 rounded-full bg-border-dark"></div>
              <div className="h-1 flex-1 rounded-full bg-border-dark"></div>
            </div>
            <p className="text-[10px] text-text-muted text-right w-full">Password Strength: Medium</p>

            <button
              className="mt-4 bg-primary text-white text-sm font-bold uppercase tracking-wider py-3 px-10 rounded-lg hover:bg-primary-dark shadow-lg shadow-primary/30 transition-all active:scale-95 w-full"
              type="button"
              onClick={() => navigate('/signup')}
            >
              Sign Up
            </button>
          </form>

          <div className="mt-6 md:hidden">
            <p className="text-text-muted text-sm">
              Already have an account?{' '}
              <label className="text-primary font-bold cursor-pointer" htmlFor="auth-toggle">
                Sign In
              </label>
            </p>
          </div>
        </div>

        {/* Sign In */}
        <div className="sign-in-container absolute top-0 right-0 h-full w-full md:w-1/2 flex flex-col items-center justify-center px-8 md:px-12 py-10 transition-all duration-600 bg-surface-dark z-10">
          <div className="flex items-center gap-2 mb-8">
            <span className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">dataset</span>
            </span>
            <h1 className="text-white text-xl font-bold tracking-wide">Allora</h1>
          </div>

          <h2 className="text-3xl font-bold text-white mb-6">Sign in to Allora</h2>

          <div className="flex gap-4 mb-4">
            <button className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center hover:bg-border-dark transition-colors bg-white">
              {/* Google icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
            <button className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center hover:bg-border-dark transition-colors bg-white/5">
              <svg className="w-5 h-5" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1h10v10H1z" fill="#f35325"></path>
                <path d="M12 1h10v10H12z" fill="#81bc06"></path>
                <path d="M1 12h10v10H1z" fill="#05a6f0"></path>
                <path d="M12 12h10v10H12z" fill="#ffba08"></path>
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-white hover:bg-border-dark transition-colors bg-white/5">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
              </svg>
            </button>
          </div>

          <p className="text-text-muted text-xs mb-6">or use your email account</p>

          <form className="w-full flex flex-col gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg">
                mail
              </span>
              <input
                className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                placeholder="Email"
                type="email"
                defaultValue="user@allora.io"
              />
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg">
                lock
              </span>
              <input
                className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                placeholder="Password"
                type="password"
                defaultValue="password123"
              />
            </div>
            <button
              type="button"
              className="text-xs text-text-muted hover:text-white transition-colors text-right w-full mb-2"
              onClick={() => navigate('/forgot-password')}
            >
              Forgot your password?
            </button>
            <button
              className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-3 px-10 rounded-lg hover:bg-primary-dark shadow-lg shadow-primary/30 transition-all active:scale-95 w-full"
              type="button"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 md:hidden">
            <p className="text-text-muted text-sm">
              Don&apos;t have an account?{' '}
              <label className="text-primary font-bold cursor-pointer" htmlFor="auth-toggle">
                Sign Up
              </label>
            </p>
          </div>
        </div>

        {/* Overlay */}
        <div className="overlay absolute top-0 left-0 w-1/2 h-full hidden md:block overflow-hidden z-50">
          <div className="absolute inset-0 bg-primary h-full w-full">
            <div
              className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat"
              data-alt="Subtle geometric cubes pattern"
            ></div>
            <div
              className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-400 rounded-full blur-[80px] opacity-40"
              data-alt="Light purple soft glow"
            ></div>
            <div
              className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-40"
              data-alt="Blue soft glow"
            ></div>
          </div>

          <div className="relative w-full h-full">
            <div className="overlay-left-content absolute inset-0 flex flex-col items-center justify-center text-center p-12 text-white h-full w-full">
              <h1 className="text-3xl font-bold mb-4">Hello, Friend!</h1>
              <p className="text-sm font-light mb-8 opacity-90 leading-relaxed">
                Enter your personal details and start your journey with Allora to manage your team efficiently.
              </p>
              <label
                className="cursor-pointer border border-white bg-transparent text-white text-xs font-bold uppercase tracking-widest py-3 px-10 rounded-lg hover:bg-white hover:text-primary transition-all active:scale-95 select-none"
                htmlFor="auth-toggle"
              >
                Sign Up
              </label>
            </div>

            <div className="overlay-right-content absolute inset-0 flex flex-col items-center justify-center text-center p-12 text-white h-full w-full">
              <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
              <p className="text-sm font-light mb-8 opacity-90 leading-relaxed">
                To keep connected with us please login with your personal info.
              </p>
              <label
                className="cursor-pointer border border-white bg-transparent text-white text-xs font-bold uppercase tracking-widest py-3 px-10 rounded-lg hover:bg-white hover:text-primary transition-all active:scale-95 select-none"
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage


