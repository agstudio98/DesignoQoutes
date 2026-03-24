import { DownloadMain } from './Download/Main';
import { DownloadFilter } from './Download/Filter';

export function DownloadsPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header Section */}
      <div className="relative py-24 px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.05)_0%,transparent_70%)]" />
        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-4">
          <p className="text-primary-yellow tracking-[0.8em] text-xs font-black uppercase">RECURSOS PREMIUM</p>
          <h1 className="text-6xl md:text-8xl text-white logo-font tracking-tighter">
            Software<span className="text-primary-yellow">Hub</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Accede a la colección más completa de herramientas profesionales, verificadas y listas para potenciar tu creatividad.
          </p>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 lg:px-12 pb-24">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Sticky Sidebar */}
          <aside className="lg:sticky lg:top-32 w-full lg:w-auto">
            <DownloadFilter />
          </aside>
          
          {/* Main Catalog */}
          <DownloadMain />
        </div>
      </div>
    </div>
  );
}
