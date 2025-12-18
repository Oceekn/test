import { useNavigate } from 'react-router-dom'
import './ForgotPasswordPage.css'

const ForgotPasswordPage = () => {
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

      <div className="relative bg-surface-dark rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-border-dark p-8 md:p-12 transition-all duration-300">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6 border border-primary/20 shadow-[0_0_15px_rgba(107,38,217,0.3)]">
            <span className="material-symbols-outlined text-3xl">lock_reset</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">Forgot Password?</h1>
          <p className="text-text-muted text-sm leading-relaxed px-2">
            Enter the email address associated with your account and we&apos;ll send you a link to reset your
            password.
          </p>
        </div>

        <form className="flex flex-col gap-6">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg group-focus-within:text-primary transition-colors duration-300">
              mail
            </span>
            <input
              className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 py-3.5 outline-none transition-all duration-300 placeholder:text-text-muted/60"
              placeholder="Enter your email"
              type="email"
              required
            />
          </div>

          <button
            className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-3.5 px-10 rounded-lg hover:bg-primary-dark shadow-lg shadow-primary/30 transition-all duration-300 active:scale-95 w-full flex items-center justify-center gap-2 group"
            type="button"
            onClick={() => navigate('/reset-password')}
          >
            <span>Send Reset Link</span>
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform duration-300">
              send
            </span>
          </button>
        </form>

        <div className="mt-8 text-center border-t border-border-dark pt-6">
          <button
            type="button"
            className="text-text-muted hover:text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors duration-300 group"
            onClick={() => navigate('/')}
          >
            <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform duration-300">
              arrow_back
            </span>
            Back to log in
          </button>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage


