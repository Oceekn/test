import { useNavigate } from 'react-router-dom'
import './ResetPasswordPage.css'

const ResetPasswordPage = () => {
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

      <div className="bg-surface-dark rounded-2xl shadow-2xl w-full max-w-[900px] overflow-hidden flex flex-row border border-border-dark min-h-[600px]">
        {/* Left info panel */}
        <div className="hidden md:flex w-1/2 bg-primary relative overflow-hidden flex-col items-center justify-center text-center p-12 text-white">
          <div className="absolute inset-0 bg-primary h-full w-full">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-400 rounded-full blur-[80px] opacity-40"></div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-40"></div>
          </div>
          <div className="relative z-10">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl inline-block mb-6 shadow-xl border border-white/20">
              <span className="material-symbols-outlined text-4xl">lock_reset</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">Secure Your Account</h2>
            <p className="text-sm font-light opacity-90 leading-relaxed max-w-xs mx-auto">
              Create a strong, unique password to keep your team&apos;s collaborative data safe and secure on Allora.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-left text-xs bg-black/20 p-4 rounded-lg backdrop-blur-sm border border-white/10 mx-auto max-w-[280px]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-green-300">check_circle</span>
                <span>Min. 8 characters</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-green-300">check_circle</span>
                <span>One uppercase letter</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-green-300">check_circle</span>
                <span>One number or symbol</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right reset form */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-8 md:px-12 py-12 relative">
          <div className="flex items-center gap-2 mb-8 absolute top-8 md:top-12 left-8 md:left-12">
            <span className="bg-primary/20 p-1.5 rounded-lg text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">dataset</span>
            </span>
            <span className="text-white text-lg font-bold tracking-wide">Allora</span>
          </div>

          <div className="w-full max-w-sm mt-10 md:mt-0">
            <h1 className="text-2xl font-bold text-white mb-2">Reset Password</h1>
            <p className="text-text-muted text-sm mb-8">
              Enter your new password below. Ensure it meets the security requirements.
            </p>

            <form className="w-full flex flex-col gap-5">
              <div className="group">
                <label className="block text-text-muted text-xs font-medium mb-1.5 ml-1">New Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg group-focus-within:text-primary transition-colors">
                    lock
                  </span>
                  <input
                    className="w-full bg-[#181221] text-white text-sm rounded-lg border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary pl-10 pr-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                    placeholder="Create new password"
                    type="password"
                    defaultValue="S3cureP@ssword"
                  />
                  <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-lg">visibility</span>
                  </button>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-[10px] text-text-muted uppercase tracking-wider font-bold">Strength</span>
                    <span className="text-[10px] text-success font-medium">Strong</span>
                  </div>
                  <div className="w-full flex gap-1 h-1.5">
                    <div className="flex-1 rounded-full bg-success transition-all duration-300"></div>
                    <div className="flex-1 rounded-full bg-success transition-all duration-300"></div>
                    <div className="flex-1 rounded-full bg-success transition-all duration-300"></div>
                    <div className="flex-1 rounded-full bg-border-dark transition-all duration-300"></div>
                  </div>
                </div>
              </div>

              <div className="group">
                <label className="block text-text-muted text-xs font-medium mb-1.5 ml-1">Confirm Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg group-focus-within:text-primary transition-colors">
                    verified_user
                  </span>
                  <input
                    className="w-full bg-[#181221] text-white text-sm rounded-lg border border-success/50 focus:border-success focus:ring-1 focus:ring-success pl-10 pr-10 py-3 outline-none transition-all placeholder:text-text-muted/60"
                    placeholder="Repeat new password"
                    type="password"
                    defaultValue="S3cureP@ssword"
                  />
                  <span
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-success"
                    title="Passwords match"
                  >
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                  </span>
                </div>
              </div>

              <button
                className="mt-2 bg-primary text-white text-sm font-bold uppercase tracking-wider py-3.5 px-10 rounded-lg hover:bg-primary-dark shadow-lg shadow-primary/30 transition-all active:scale-95 w-full flex items-center justify-center gap-2 group"
                type="button"
                onClick={() => navigate('/')}
              >
                <span>Set New Password</span>
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </form>

            <div className="mt-8 text-center">
              <button
                type="button"
                className="text-sm text-text-muted hover:text-white transition-colors inline-flex items-center gap-2 group"
                onClick={() => navigate('/')}
              >
                <span className="material-symbols-outlined text-base group-hover:-translate-x-1 transition-transform">
                  arrow_back
                </span>
                Back to Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPasswordPage


