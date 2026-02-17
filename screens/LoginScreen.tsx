import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      {/* Header Gradient Accent */}
      <div className="absolute top-0 left-0 right-0 h-80 bg-gradient-to-br from-[#2513ec] to-[#9d4edd] opacity-90 z-0 rounded-b-[40px]">
        <div className="w-full h-full opacity-20 absolute top-0 left-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 2px, transparent 2.5px)', backgroundSize: '30px 30px' }}></div>
      </div>

      {/* Top Nav Area */}
      <div className="relative z-10 pt-14 px-6 flex items-center justify-between">
        <button className="text-white/80 hover:text-white">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <h2 className="text-white text-lg font-semibold tracking-tight">JobPortal</h2>
        <div className="w-6"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 px-6 pt-8 pb-12 flex flex-col items-center">
        <div className="text-center mb-8">
          <h1 className="text-white text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-white/80 text-sm">Sign in to explore your next opportunity</p>
        </div>

        {/* Toggle */}
        <div className="w-full max-w-sm mb-6 flex bg-white/20 p-1 rounded-xl backdrop-blur-md border border-white/10">
          <button className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-white text-primary shadow-sm transition-all">Login</button>
          <button className="flex-1 py-2.5 text-sm font-semibold rounded-lg text-white/90 hover:bg-white/10 transition-all">Register</button>
        </div>

        {/* Form Card */}
        <div className="w-full max-w-sm glass-effect rounded-3xl p-8 shadow-2xl bg-white/80">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <input 
                type="email" 
                id="email" 
                className="peer w-full bg-transparent border-0 border-b-2 border-primary/20 focus:border-primary focus:ring-0 pt-6 pb-2 px-0 text-sm transition-all outline-none"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="email" className="absolute left-0 top-4 text-primary/60 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-primary/40 peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary font-medium pointer-events-none">
                Email Address
              </label>
            </div>

            <div className="relative group">
              <input 
                type="password" 
                id="password" 
                className="peer w-full bg-transparent border-0 border-b-2 border-primary/20 focus:border-primary focus:ring-0 pt-6 pb-2 px-0 text-sm transition-all outline-none"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="password" className="absolute left-0 top-4 text-primary/60 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-primary/40 peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary font-medium pointer-events-none">
                Password
              </label>
              <button type="button" className="absolute right-0 top-4 text-primary/40 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">visibility</span>
              </button>
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-xs font-semibold text-primary hover:underline">Forgot Password?</a>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all active:scale-[0.98]">
              Sign In
            </button>
          </form>

          <div className="flex items-center my-8">
            <div className="flex-grow h-px bg-primary/10"></div>
            <span className="mx-4 text-[10px] uppercase tracking-widest text-primary/40 font-bold">Or continue with</span>
            <div className="flex-grow h-px bg-primary/10"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 bg-white border border-primary/10 rounded-xl hover:bg-primary/5 transition-colors">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr8jV08wGaUqNDwy8iVzA275OieFD86TUYE1nHA-3WUdU9q5Lk_gUTCGMb1DsUAxAXKVLS8xv-W7M6jhjtmQQhBVFLgptKt0Z9jcY2xoLO2z-wdwV7XH87gkZZ5bthcdjEXGhASbnr3x81VTg8bsr1Rt0YG43iWxFBEWI1cjlWZqd5ry8aMcadwEs4HO1uYigAWTL2AbX8qqHvP1EJU_nwNpgLXtjSpxUEuRKdAkpRfm9Q5EWTRy1ms8jQqKOfaiKlz8uAm5tsb30q" alt="Google" className="w-4 h-4" />
              <span className="text-sm font-semibold text-[#121022]">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-white border border-primary/10 rounded-xl hover:bg-primary/5 transition-colors">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXC8xFYcjgO7mMYhtx6bf8336KNQ7wfKOxqC9MWlyNFmH_7jrCpJyMKphmrF5UdT_YK1BOkGMlH_N-dfnDtXYFtQlYZ0PQPVyTtgADHrUkJ2jmbk_Cz0CD8EectnM4tlDVD7RA1r-koBpZHJrCDImESJj9L4BAxtBDahJoec7ApzPN-eG_7pS9a3vRS3f2q2jeXoDqzlOOZZ7OHgrnlJ5ofEaBlRNKIC0I_dGwAVD6FJJLfHAIdIkA6ZQYNBSMPX5CE_VMB9MTPh-H" alt="LinkedIn" className="w-4 h-4" />
              <span className="text-sm font-semibold text-[#121022]">LinkedIn</span>
            </button>
          </div>
        </div>

        <div className="mt-auto pt-10 text-center">
          <p className="text-primary/60 text-sm">
            Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Join Now</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;