export function TopTrends() {
  const trends = [
    { 
      title: "Futurismo Orgánico", 
      description: "La nueva ola de curvas naturales y neones que están redefiniendo el minimalismo digital.", 
      stars: 5,
      tag: "VANGUARDIA",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    { 
      title: "Skeuomorfismo 2026", 
      description: "La vuelta de las texturas táctiles y el realismo sensorial en las interfaces de nueva generación.", 
      stars: 4,
      tag: "NOSTALGIA",
      color: "from-orange-500/20 to-red-500/20"
    },
    { 
      title: "Tipografía Generativa", 
      description: "Diseño de fuentes impulsado por algoritmos que se adaptan en tiempo real al contexto emocional.", 
      stars: 5,
      tag: "IA",
      color: "from-purple-500/20 to-pink-500/20"
    }
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 px-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-yellow/5 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-crimson/5 rounded-full blur-[100px] animate-pulse delay-1000" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="mb-20 text-center space-y-4">
          <h2 className="text-6xl md:text-8xl text-white logo-font tracking-tighter inline-block relative">
            TRENDING
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary-yellow via-dark-orange to-crimson rounded-full" />
          </h2>
          <p className="text-dark-orange text-xl tracking-[0.5em] font-light">MOMENTUM ACTUAL</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {trends.map((trend, i) => (
            <div 
              key={i} 
              className={`group relative p-10 rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/10 hover:border-primary-yellow/50 transition-all duration-700 hover:-translate-y-4 shadow-2xl overflow-hidden`}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${trend.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <span className="px-4 py-1 rounded-full border border-primary-yellow/30 text-primary-yellow text-xs tracking-widest bg-primary-yellow/5">
                    {trend.tag}
                  </span>
                  <div className="flex gap-1 text-primary-yellow drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">
                    {"★".repeat(trend.stars)}
                  </div>
                </div>

                <h3 className="text-4xl text-white mb-6 logo-font group-hover:text-primary-yellow transition-colors duration-500 leading-tight">
                  {trend.title}
                </h3>
                
                <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-200 transition-colors duration-500 mb-10 min-h-[80px]">
                  {trend.description}
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="w-12 h-1 bg-primary-yellow/20 group-hover:w-full transition-all duration-700" />
                  <button className="whitespace-nowrap text-sm uppercase tracking-widest text-dark-orange hover:text-primary-yellow transition-colors font-bold">
                    Explorar →
                  </button>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary-yellow/10 rounded-full blur-2xl group-hover:bg-primary-yellow/20 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
