import { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, Box, Search, Filter } from 'lucide-react';

type Category = {
  name: string;
  subcategories?: string[];
  isOpen?: boolean;
};

export function DownloadFilter() {
  const [categories, setCategories] = useState<Category[]>([
    { name: "Adobe Suite", subcategories: ["Photoshop", "Illustrator", "After Effects", "Premiere", "InDesign", "Lightroom"], isOpen: true },
    { name: "Edición Video", subcategories: ["Final Cut Pro", "DaVinci Resolve", "CapCut Desktop", "Sony Vegas"], isOpen: false },
    { name: "Diseño UI/UX", subcategories: ["Figma Desktop", "Adobe XD", "Sketch", "Framer"], isOpen: false },
    { name: "3D & Render", subcategories: ["Blender", "Cinema 4D", "ZBrush", "KeyShot", "Octane Render"], isOpen: false },
    { name: "Audio & Music", subcategories: ["Ableton Live", "FL Studio", "Logic Pro", "Audition"], isOpen: false }
  ]);

  const toggle = (index: number) => {
    const newCats = [...categories];
    newCats[index].isOpen = !newCats[index].isOpen;
    setCategories(newCats);
  };

  return (
    <div className="w-full md:w-80 flex flex-col gap-8">
      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary-yellow transition-colors" />
        <input 
          type="text" 
          placeholder="BUSCAR SOFTWARE..." 
          className="w-full bg-slate-900/50 border border-white/5 p-4 pl-12 text-xs font-black tracking-widest text-white outline-none focus:border-primary-yellow/30 transition-all rounded-2xl"
        />
      </div>

      <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-8">
        <div className="flex items-center gap-3 mb-8 text-primary-yellow">
          <Filter className="w-5 h-5" />
          <h3 className="text-xl text-white logo-font uppercase tracking-widest">Filtros</h3>
        </div>

        <div className="space-y-6">
          {categories.map((cat, i) => (
            <div key={i} className="select-none">
              <div 
                onClick={() => toggle(i)}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg transition-colors ${cat.isOpen ? "bg-primary-yellow/10 text-primary-yellow" : "bg-white/5 text-gray-500 group-hover:text-white"}`}>
                    <Folder className="w-4 h-4" />
                  </div>
                  <span className={`text-sm font-bold tracking-wide transition-colors ${cat.isOpen ? "text-white" : "text-gray-400 group-hover:text-gray-200"}`}>
                    {cat.name}
                  </span>
                </div>
                {cat.isOpen ? <ChevronDown className="w-4 h-4 text-primary-yellow" /> : <ChevronRight className="w-4 h-4 text-gray-600" />}
              </div>
              
              {cat.isOpen && cat.subcategories && (
                <div className="ml-11 mt-4 space-y-3 animate-fade-in border-l border-white/5 pl-4">
                  {cat.subcategories.map((sub, j) => (
                    <div key={j} className="flex items-center gap-3 text-gray-500 hover:text-primary-yellow cursor-pointer group transition-colors">
                      <Box className="w-3 h-3 opacity-30 group-hover:opacity-100" />
                      <span className="text-xs font-bold uppercase tracking-widest">{sub}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <button className="w-full mt-10 py-4 border border-white/5 bg-white/5 hover:bg-white/10 transition-all text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-white rounded-2xl">
          Limpiar Filtros
        </button>
      </div>
    </div>
  );
}
