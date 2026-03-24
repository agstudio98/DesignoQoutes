import { Search, Monitor, Smartphone, Globe } from 'lucide-react';

export function DiscussionFilter() {
  return (
    <div className="p-8 bg-slate-900 border-b border-white/10 sticky top-20 z-40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center">
        <div className="relative w-full md:flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-yellow transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar temas candentes..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-800 border-2 border-white/5 focus:border-primary-yellow outline-none transition-all placeholder:text-gray-600"
          />
        </div>
        
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-dark-orange transition-colors border border-white/5">
            <Monitor className="w-5 h-5" /> Windows
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-dark-orange transition-colors border border-white/5">
            <Smartphone className="w-5 h-5" /> Mobile
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-dark-orange transition-colors border border-white/5">
            <Globe className="w-5 h-5" /> Web
          </button>
        </div>
      </div>
    </div>
  );
}
