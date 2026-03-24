export function MainHero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-8 text-center overflow-hidden">
      {/* Immersive Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-yellow/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-crimson/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 animate-fade-in space-y-8">
        <div className="space-y-2">
          <p className="text-primary-yellow tracking-[1em] text-sm md:text-xl font-black uppercase drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
            EL FUTURO DEL DISEÑO
          </p>
          <h1 className="text-7xl md:text-[12rem] logo-font text-white leading-none tracking-tighter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            Designo<span className="text-primary-yellow">Quotes</span>
          </h1>
        </div>

        <div className="max-w-4xl mx-auto relative px-8">
          <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary-yellow to-transparent" />
          <div className="absolute -right-4 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-crimson to-transparent" />
          <p className="text-xl md:text-3xl text-gray-300 leading-relaxed font-light italic py-6">
            "Donde las ideas se encuentran, el diseño cobra vida y la comunidad inspira el futuro."
          </p>
        </div>

        <div className="mt-16 flex flex-col md:flex-row gap-8 justify-center items-center">
          <button className="group relative px-12 py-5 bg-crimson overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,20,60,0.3)]">
            <div className="absolute inset-0 bg-gradient-to-r from-dark-orange to-primary-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 text-white text-2xl font-black tracking-widest uppercase">
              Unirse al Foro
            </span>
          </button>
          
          <button className="px-12 py-5 bg-transparent border-2 border-white/10 hover:border-primary-yellow/50 hover:bg-white/5 transition-all duration-500 text-2xl font-black tracking-widest uppercase text-white group">
            <span className="group-hover:text-primary-yellow transition-colors">Explorar Apps</span>
          </button>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-primary-yellow to-transparent animate-bounce" />
    </section>
  );
}
