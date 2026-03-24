import { Share2, Download, MessageSquare, Zap } from 'lucide-react';

export function Features() {
  const features = [
    { 
      icon: Share2, 
      title: "Comparte Ideas", 
      description: "Conecta con diseñadores de todo el mundo y comparte tus visiones.",
      color: "text-primary-yellow",
      borderColor: "group-hover:border-primary-yellow/50",
      shadowColor: "group-hover:shadow-primary-yellow/10"
    },
    { 
      icon: Download, 
      title: "Descarga Apps", 
      description: "Acceso exclusivo a herramientas y recursos de diseño premium.",
      color: "text-dark-orange",
      borderColor: "group-hover:border-dark-orange/50",
      shadowColor: "group-hover:shadow-dark-orange/10"
    },
    { 
      icon: MessageSquare, 
      title: "Debate Trends", 
      description: "Participa en conversaciones profundas sobre el futuro del diseño.",
      color: "text-crimson",
      borderColor: "group-hover:border-crimson/50",
      shadowColor: "group-hover:shadow-crimson/10"
    },
    { 
      icon: Zap, 
      title: "Aprende Rápido", 
      description: "Cursos intensivos y micro-learning para dominar nuevas técnicas.",
      color: "text-white",
      borderColor: "group-hover:border-white/50",
      shadowColor: "group-hover:shadow-white/10"
    },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 px-8 bg-slate-950 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className={`group flex flex-col p-8 rounded-2xl bg-slate-900/50 border border-white/5 transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${f.borderColor} ${f.shadowColor} hover:shadow-2xl cursor-default backdrop-blur-sm`}
            >
              <div className={`mb-8 p-4 rounded-xl bg-white/5 w-fit group-hover:bg-white/10 transition-colors duration-500`}>
                <f.icon className={`w-12 h-12 ${f.color} group-hover:drop-shadow-[0_0_15px_currentColor] transition-all duration-500`} />
              </div>
              
              <h3 className="text-2xl font-bold tracking-widest mb-4 text-white group-hover:text-primary-yellow transition-colors">
                {f.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {f.description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-xs font-black tracking-[0.3em] text-white/20 group-hover:text-white/40 transition-colors">
                <span>0{i + 1}</span>
                <div className="h-[1px] w-full bg-current" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
