import { Trophy, Medal, Crown } from 'lucide-react';

export function TopUsers() {
  const users = [
    { name: "DesignMaster", points: 15400, rank: 1, avatar: "DM", bio: "Visual Storyteller & UI/UX Guru" },
    { name: "StudioAg", points: 12100, rank: 2, avatar: "SA", bio: "Motion Design & Branding" },
    { name: "UX_Queen", points: 9800, rank: 3, avatar: "UQ", bio: "Product Design Strategy" },
  ];

  const getRankIcon = (rank: number) => {
    switch(rank) {
      case 1: return <Crown className="w-8 h-8 text-primary-yellow" />;
      case 2: return <Medal className="w-8 h-8 text-slate-300" />;
      case 3: return <Medal className="w-8 h-8 text-orange-400" />;
      default: return null;
    }
  };

  const getRankColor = (rank: number) => {
    switch(rank) {
      case 1: return "border-primary-yellow shadow-[0_0_30px_rgba(255,215,0,0.15)]";
      case 2: return "border-slate-400/50 shadow-[0_0_20px_rgba(255,255,255,0.05)]";
      case 3: return "border-orange-500/50 shadow-[0_0_20px_rgba(255,140,0,0.05)]";
      default: return "border-white/5";
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 px-8 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <h2 className="text-6xl text-white logo-font inline-flex items-center gap-4">
              COMMUNITY <Trophy className="w-12 h-12 text-primary-yellow animate-bounce" />
            </h2>
            <p className="text-gray-500 tracking-[0.2em] font-medium uppercase">Los arquitectos del mañana</p>
          </div>
          <button className="px-8 py-4 border border-white/10 hover:border-primary-yellow/50 transition-all text-sm tracking-widest uppercase font-bold hover:bg-white/5">
            Ver Ranking Completo
          </button>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {users.map((user, i) => (
            <div 
              key={i} 
              className={`relative group w-full max-w-sm p-10 bg-slate-900/40 backdrop-blur-md border-2 ${getRankColor(user.rank)} rounded-[3rem] transition-all duration-700 hover:-translate-y-6 ${user.rank === 1 ? 'lg:-translate-y-8 z-10' : 'z-0'}`}
            >
              <div className="absolute -top-6 -right-6 p-4 bg-slate-950 rounded-2xl border border-white/10 group-hover:rotate-12 transition-transform duration-500">
                {getRankIcon(user.rank)}
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="relative mb-8">
                  <div className={`w-32 h-32 rounded-full flex items-center justify-center text-5xl font-black text-white bg-gradient-to-tr from-slate-800 to-slate-900 border-4 ${user.rank === 1 ? 'border-primary-yellow' : 'border-white/10'} group-hover:scale-110 transition-transform duration-500`}>
                    {user.avatar}
                  </div>
                  {user.rank === 1 && (
                    <div className="absolute -bottom-2 -right-2 bg-primary-yellow text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-primary-yellow/20">
                      Top #1
                    </div>
                  )}
                </div>

                <h3 className="text-3xl font-bold mb-2 text-white logo-font tracking-wide">
                  {user.name}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 px-4">
                  {user.bio}
                </p>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

                <div className="space-y-1">
                  <p className="text-primary-yellow text-4xl font-black tabular-nums drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]">
                    {user.points.toLocaleString()}
                  </p>
                  <p className="text-gray-500 text-[10px] uppercase tracking-[0.4em] font-bold">XP TOTAL</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
