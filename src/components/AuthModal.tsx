import { useState } from 'react';
import { X, Mail, Lock, User, GitPullRequest, Globe } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border-2 border-primary-yellow/20 p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary-yellow/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-crimson/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl text-white logo-font mb-2">
              {isLogin ? 'BIENVENIDO' : 'ÚNETE'}
            </h2>
            <p className="text-primary-yellow text-xs tracking-[0.3em] font-black uppercase">
              {isLogin ? 'Ingresa a tu cuenta' : 'Crea una nueva cuenta'}
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary-yellow transition-colors" />
                <input 
                  type="text" 
                  placeholder="Nombre de usuario" 
                  className="w-full bg-slate-950 border border-white/10 p-4 pl-12 text-white outline-none focus:border-primary-yellow/50 transition-all placeholder:text-gray-600"
                />
              </div>
            )}
            
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary-yellow transition-colors" />
              <input 
                type="email" 
                placeholder="Correo electrónico" 
                className="w-full bg-slate-950 border border-white/10 p-4 pl-12 text-white outline-none focus:border-primary-yellow/50 transition-all placeholder:text-gray-600"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary-yellow transition-colors" />
              <input 
                type="password" 
                placeholder="Contraseña" 
                className="w-full bg-slate-950 border border-white/10 p-4 pl-12 text-white outline-none focus:border-primary-yellow/50 transition-all placeholder:text-gray-600"
              />
            </div>

            <button className="w-full py-4 bg-crimson hover:bg-dark-orange text-white font-black tracking-widest uppercase transition-all duration-500 shadow-lg shadow-crimson/20 active:scale-95">
              {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4 text-gray-600 text-xs font-bold uppercase tracking-widest">
            <div className="h-px flex-1 bg-white/5" />
            <span>O continúa con</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 p-3 bg-white/5 border border-white/5 hover:border-white/20 transition-all text-xs font-bold uppercase tracking-widest text-gray-300">
              <Globe className="w-4 h-4" /> Google
            </button>
            <button className="flex items-center justify-center gap-2 p-3 bg-white/5 border border-white/5 hover:border-white/20 transition-all text-xs font-bold uppercase tracking-widest text-gray-300">
              <GitPullRequest className="w-4 h-4" /> Github
            </button>
          </div>

          <p className="mt-10 text-center text-gray-500 text-sm">
            {isLogin ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-primary-yellow hover:text-dark-orange transition-colors font-bold"
            >
              {isLogin ? 'Regístrate aquí' : 'Inicia sesión aquí'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
