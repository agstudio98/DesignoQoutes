import { Download, Star, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

const SOFTWARES = [
  { name: "Adobe Photoshop 2026", category: "Adobe Suite", downloads: "125k+", rating: 4.9, trending: true, size: "2.4 GB" },
  { name: "Final Cut Pro X", category: "Video Editing", downloads: "88k+", rating: 4.8, trending: true, size: "3.1 GB" },
  { name: "DaVinci Resolve 19", category: "Video Editing", downloads: "95k+", rating: 4.7, trending: false, size: "1.8 GB" },
  { name: "Figma Desktop", category: "UI/UX Design", downloads: "230k+", rating: 5.0, trending: true, size: "150 MB" },
  { name: "Blender 4.5", category: "3D Modeling", downloads: "410k+", rating: 4.9, trending: false, size: "450 MB" },
  { name: "Illustrator 2026", category: "Adobe Suite", downloads: "92k+", rating: 4.8, trending: true, size: "1.2 GB" },
  { name: "After Effects 2026", category: "Adobe Suite", downloads: "75k+", rating: 4.6, trending: false, size: "2.8 GB" },
  { name: "Cinema 4D R27", category: "3D Modeling", downloads: "45k+", rating: 4.9, trending: true, size: "1.5 GB" },
  { name: "Ableton Live 12", category: "Audio Production", downloads: "62k+", rating: 4.8, trending: false, size: "2.1 GB" },
  { name: "ZBrush 2026", category: "3D Modeling", downloads: "38k+", rating: 4.7, trending: false, size: "1.1 GB" },
  { name: "Premiere Pro 2026", category: "Adobe Suite", downloads: "110k+", rating: 4.5, trending: true, size: "1.9 GB" },
  { name: "Sketch", category: "UI/UX Design", downloads: "55k+", rating: 4.4, trending: false, size: "80 MB" },
];

export function DownloadMain() {
  return (
    <div className="flex-1 p-8 lg:p-12">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl text-white logo-font tracking-widest uppercase">
          CATÁLOGO <span className="text-primary-yellow">DISPONIBLE</span>
        </h2>
        <div className="flex items-center gap-4 text-xs font-black tracking-widest text-gray-500 uppercase">
          <span>{SOFTWARES.length} RESULTADOS</span>
          <div className="w-12 h-px bg-white/10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {SOFTWARES.map((sw, i) => (
          <div 
            key={i} 
            className="group relative bg-slate-900/40 backdrop-blur-sm border border-white/5 p-8 rounded-3xl hover:border-primary-yellow/50 transition-all duration-700 hover:-translate-y-2 shadow-xl overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-yellow/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-yellow/10 transition-all" />

            {sw.trending && (
              <div className="absolute top-6 right-6 bg-primary-yellow text-black px-3 py-1 rounded-full flex items-center gap-2 text-[10px] uppercase tracking-tighter font-black shadow-lg shadow-primary-yellow/20">
                <TrendingUp className="w-3 h-3" /> Tendencia
              </div>
            )}
            
            <div className="mb-8">
              <p className="text-primary-yellow text-[10px] font-black uppercase tracking-[0.3em] mb-2">{sw.category}</p>
              <h3 className="text-2xl text-white font-bold leading-tight group-hover:text-primary-yellow transition-colors italic">
                {sw.name}
              </h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Valoración</p>
                <div className="flex items-center text-primary-yellow">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="text-sm ml-1 font-black">{sw.rating}</span>
                </div>
              </div>
              <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Peso</p>
                <div className="flex items-center text-white">
                  <Zap className="w-3 h-3 text-dark-orange" />
                  <span className="text-sm ml-1 font-black">{sw.size}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{sw.downloads} DESC</span>
                <span className="flex items-center gap-1 text-[10px] text-green-500 font-bold">
                  <ShieldCheck className="w-3 h-3" /> Verificado
                </span>
              </div>
              <button className="group/btn relative px-6 py-3 bg-white/5 hover:bg-primary-yellow border border-white/10 hover:border-primary-yellow transition-all rounded-xl overflow-hidden">
                <div className="relative z-10 flex items-center gap-2">
                  <Download className="w-4 h-4 text-white group-hover/btn:text-black transition-colors" />
                  <span className="text-xs font-black uppercase tracking-widest text-white group-hover/btn:text-black">Descargar</span>
                </div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
