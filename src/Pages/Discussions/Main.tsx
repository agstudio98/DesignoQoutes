import { useState } from 'react';
import { MessageCircle, Star, ArrowLeft, Send, Search, Filter, TrendingUp, Clock, Users } from 'lucide-react';

type Topic = {
  id: number;
  title: string;
  author: string;
  replies: number;
  rating: number;
  content: string;
  category: string;
  date: string;
  comments: { user: string; text: string; rating: number; date: string; avatar: string }[];
};

const INITIAL_TOPICS: Topic[] = [
  {
    id: 1,
    title: "Adobe Creative Cloud 2026: ¿Vale la pena la suscripción?",
    author: "DesignGuru",
    replies: 124,
    rating: 4.5,
    category: "Software",
    date: "Hace 2 horas",
    content: "He estado probando las nuevas funciones de IA en Photoshop e Illustrator. La integración es fluida pero el costo sigue subiendo. ¿Creen que las alternativas como Affinity o Figma están alcanzando el nivel necesario para un flujo profesional completo?",
    comments: [
      { user: "ArtVandalay", text: "La IA generativa está rompiendo todo, me encanta la rapidez pero me asusta el futuro del pixel-perfect manual.", rating: 5, date: "Hace 1 hora", avatar: "AV" },
      { user: "OldSchool", text: "Prefiero las herramientas manuales, esto le quita el alma al diseño. La suscripción es un robo.", rating: 3, date: "Hace 45 min", avatar: "OS" },
      { user: "PixelPerfect", text: "Honestamente, Affinity Photo ya hace el 90% de lo que necesito sin pagar renta mensual.", rating: 4, date: "Hace 10 min", avatar: "PP" }
    ]
  },
  {
    id: 2,
    title: "Final Cut vs Premiere Pro: El gran debate de este año",
    author: "VideoEdits",
    replies: 89,
    rating: 4.8,
    category: "Video",
    date: "Hace 5 horas",
    content: "Con los nuevos procesadores, la optimización de Final Cut es increíble, pero Premiere tiene mejor ecosistema con After Effects. ¿Alguien ha notado mejoras reales en el motor de Mercury?",
    comments: [
      { user: "AppleFan", text: "La velocidad de renderizado en los M4 es imbatible. No vuelvo a Premiere ni loco.", rating: 5, date: "Hace 3 horas", avatar: "AF" },
      { user: "AdobeUser", text: "El Dynamic Link entre Premiere y AE es lo que me mantiene aquí. FCPX se siente muy rígido.", rating: 4, date: "Hace 2 horas", avatar: "AU" }
    ]
  },
  {
    id: 3,
    title: "Diseño con IA: ¿Oportunidad o fin de la profesión?",
    author: "FutureMind",
    replies: 256,
    rating: 4.2,
    category: "IA",
    date: "Ayer",
    content: "Estamos viendo una democratización masiva del diseño. Herramientas como Midjourney y DALL-E 3 están permitiendo que cualquiera cree 'arte'. ¿Dónde queda nuestro valor como profesionales?",
    comments: [
      { user: "CreativeDir", text: "Nuestro valor pasa de 'ejecutores' a 'curadores'. Hay que adaptarse.", rating: 4, date: "Ayer", avatar: "CD" },
      { user: "SketchArtist", text: "El concepto y la estrategia no los puede replicar una IA... por ahora.", rating: 5, date: "Ayer", avatar: "SA" }
    ]
  },
  {
    id: 4,
    title: "Setup Minimalista 2026: ¿Menos es más?",
    author: "ZenDesign",
    replies: 67,
    rating: 4.9,
    category: "Hardware",
    date: "Hace 1 día",
    content: "He reducido mi espacio de trabajo a solo una laptop y un monitor ultrapanorámico. La claridad mental es increíble.",
    comments: [
      { user: "Maximalist", text: "Necesito mis 3 monitores y mi tableta gráfica gigante para sentirme productivo.", rating: 3, date: "Hace 12 horas", avatar: "MX" }
    ]
  }
];

export function DiscussionMain() {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTopics = INITIAL_TOPICS.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedTopic) {
    return (
      <div className="max-w-5xl mx-auto py-12 px-8 animate-fade-in pb-32">
        <button 
          onClick={() => setSelectedTopic(null)}
          className="flex items-center gap-3 text-gray-500 hover:text-primary-yellow transition-all mb-10 group bg-white/5 px-6 py-3 rounded-2xl border border-white/5"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" /> 
          <span className="text-xs font-black uppercase tracking-widest">Volver al Foro</span>
        </button>

        <div className="relative group mb-12">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-yellow/20 to-crimson/20 blur opacity-25 group-hover:opacity-50 transition-opacity" />
          <div className="relative bg-slate-900/60 backdrop-blur-xl border border-white/10 p-12 rounded-[3rem]">
            <div className="flex flex-wrap justify-between items-start gap-6 mb-8">
              <span className="px-4 py-1 bg-primary-yellow/10 text-primary-yellow text-[10px] font-black uppercase tracking-[0.3em] rounded-full border border-primary-yellow/20">
                {selectedTopic.category}
              </span>
              <div className="flex items-center gap-4 text-gray-500 text-xs font-bold">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {selectedTopic.date}</span>
                <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {selectedTopic.replies} activos</span>
              </div>
            </div>

            <h2 className="text-5xl text-white font-bold mb-6 italic leading-tight">"{selectedTopic.title}"</h2>
            
            <div className="flex items-center gap-4 mb-10 pb-10 border-b border-white/5">
              <div className="w-12 h-12 bg-slate-800 rounded-full border-2 border-dark-orange flex items-center justify-center text-xl font-black text-dark-orange">
                {selectedTopic.author[0]}
              </div>
              <div>
                <p className="text-white font-black text-lg">@{selectedTopic.author}</p>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Autor del hilo</p>
              </div>
            </div>

            <p className="text-2xl leading-relaxed text-gray-300 font-light italic">
              "{selectedTopic.content}"
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl text-white logo-font uppercase tracking-widest">Respuestas</h3>
            <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-black text-gray-500">
              {selectedTopic.comments.length}
            </span>
          </div>

          {selectedTopic.comments.map((comment, i) => (
            <div key={i} className="group relative bg-slate-900/40 border border-white/5 p-8 rounded-[2rem] hover:border-white/10 transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 font-black border border-white/5">
                    {comment.avatar}
                  </div>
                  <div>
                    <span className="font-black text-white block">@{comment.user}</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{comment.date}</span>
                  </div>
                </div>
                <div className="flex gap-1 text-primary-yellow drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]">
                  {"★".repeat(comment.rating)}
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-lg pl-14">
                {comment.text}
              </p>
            </div>
          ))}
          
          <div className="mt-16 sticky bottom-8 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-yellow/30 via-crimson/30 to-primary-yellow/30 blur opacity-50 rounded-[2rem]" />
            <div className="relative flex gap-4 bg-slate-900 p-4 border-2 border-white/10 rounded-[2rem]">
              <input 
                type="text" 
                placeholder="AÑADE TU OPINIÓN AL DEBATE..." 
                className="flex-1 bg-transparent border-none p-4 text-white font-bold tracking-widest text-xs outline-none"
              />
              <button className="bg-primary-yellow px-8 py-4 text-black font-black uppercase tracking-widest hover:bg-white transition-all rounded-[1.5rem] flex items-center gap-2">
                <Send className="w-4 h-4" /> Enviar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-8 pb-32">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-6 mb-16">
        <div className="relative flex-1 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary-yellow transition-colors" />
          <input 
            type="text" 
            placeholder="BUSCAR EN LOS DEBATES..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/50 border-2 border-white/5 p-6 pl-16 text-xs font-black tracking-[0.3em] text-white outline-none focus:border-primary-yellow/20 transition-all rounded-[2rem]"
          />
        </div>
        <button className="flex items-center gap-3 px-8 bg-slate-900 border-2 border-white/5 rounded-[2rem] hover:border-primary-yellow/20 transition-all group">
          <Filter className="w-5 h-5 text-gray-500 group-hover:text-primary-yellow transition-colors" />
          <span className="text-xs font-black uppercase tracking-widest text-white">Filtrar</span>
        </button>
      </div>

      <div className="space-y-6">
        {filteredTopics.map((topic) => (
          <div 
            key={topic.id}
            onClick={() => setSelectedTopic(topic)}
            className="group relative bg-slate-900/40 border border-white/5 p-10 rounded-[2.5rem] hover:border-primary-yellow/30 transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-yellow/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-yellow/10 transition-all" />
            
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-white/5 text-[10px] font-black uppercase tracking-widest text-gray-400 rounded-full border border-white/5">
                  {topic.category}
                </span>
                <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{topic.date}</span>
                {topic.replies > 100 && (
                  <span className="flex items-center gap-1 text-[10px] text-crimson font-black uppercase tracking-widest">
                    <TrendingUp className="w-3 h-3" /> Viral
                  </span>
                )}
              </div>

              <h3 className="text-3xl text-white font-bold group-hover:text-primary-yellow transition-colors mb-4 italic leading-tight">
                "{topic.title}"
              </h3>
              
              <div className="flex justify-between items-center pt-6 border-t border-white/5">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-dark-orange">
                    <div className="w-2 h-2 bg-dark-orange rounded-full animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest">@{topic.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{topic.replies} RESPUESTAS</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 bg-primary-yellow text-black px-4 py-1 rounded-full shadow-lg shadow-primary-yellow/10">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-black">{topic.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
