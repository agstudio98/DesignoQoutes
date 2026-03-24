import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Menu, X } from 'lucide-react';
import { AuthModal } from './AuthModal';

export function Navbar() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-8 py-5 bg-slate-950/40 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5 shadow-2xl">
        <Link to="/" className="text-3xl md:text-4xl logo-font text-white group flex items-center gap-2">
          Designo<span className="text-primary-yellow group-hover:text-dark-orange transition-colors">Quotes</span>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          <Link to="/downloads" className="text-sm font-black uppercase tracking-[0.3em] text-gray-400 hover:text-primary-yellow transition-all">Descargas</Link>
          <Link to="/discussions" className="text-sm font-black uppercase tracking-[0.3em] text-gray-400 hover:text-primary-yellow transition-all">Discusiones</Link>
          
          <div className="w-px h-6 bg-white/10" />
          
          <button 
            onClick={() => setIsAuthOpen(true)}
            className="flex items-center gap-3 px-6 py-2 border border-white/10 hover:border-primary-yellow/50 hover:bg-white/5 transition-all group"
          >
            <User className="w-5 h-5 text-gray-400 group-hover:text-primary-yellow transition-colors" />
            <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-primary-yellow transition-colors">Ingresar</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950 pt-24 px-8 flex flex-col gap-8 animate-fade-in md:hidden">
          <Link onClick={() => setIsMenuOpen(false)} to="/downloads" className="text-3xl logo-font text-white">Descargas</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/discussions" className="text-3xl logo-font text-white">Discusiones</Link>
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              setIsAuthOpen(true);
            }}
            className="w-full py-4 bg-primary-yellow text-black font-black uppercase tracking-widest"
          >
            Ingresar
          </button>
        </div>
      )}

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}
