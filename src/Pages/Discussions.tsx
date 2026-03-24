import { DiscussionMain } from './Discussions/Main';
import { DiscussionFilter } from './Discussions/Filter';

export function DiscussionsPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="py-16 text-center border-b border-white/5">
        <h1 className="text-6xl text-primary-yellow logo-font tracking-widest uppercase">Foro de Discusión</h1>
        <p className="text-xl text-gray-500 mt-4 italic">"Donde el diseño se vuelve diálogo."</p>
      </div>
      <DiscussionFilter />
      <DiscussionMain />
    </div>
  );
}
