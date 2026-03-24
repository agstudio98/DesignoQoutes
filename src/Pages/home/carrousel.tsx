import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function ImageCarousel() {
  const slides = [
    {
      url: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
      phrase: "La simplicidad es la máxima sofisticación."
    },
    {
      url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200",
      phrase: "Diseño es función, pero también emoción."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 px-8 overflow-hidden bg-slate-950">
      <div className="relative max-w-6xl mx-auto w-full h-[600px] border-4 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)] group overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              i === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-125"
            }`}
          >
            <img src={slide.url} alt={`Slide ${i}`} className="w-full h-full object-cover grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20" />
            <div className={`absolute bottom-20 left-12 right-12 transition-all duration-1000 delay-300 ${
              i === currentIndex ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
            }`}>
              <p className="text-5xl md:text-7xl text-primary-yellow logo-font drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] italic text-center">
                "{slide.phrase}"
              </p>
            </div>
          </div>
        ))}
        
        <button 
          onClick={() => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-8 top-1/2 -translate-y-1/2 p-4 bg-black/50 hover:bg-primary-yellow text-white hover:text-black transition-all z-10 rounded-full border border-white/10"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
          className="absolute right-8 top-1/2 -translate-y-1/2 p-4 bg-black/50 hover:bg-primary-yellow text-white hover:text-black transition-all z-10 rounded-full border border-white/10"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-6 z-10">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentIndex(i)}
              className={`w-16 h-1 transition-all duration-500 ${i === currentIndex ? "bg-primary-yellow shadow-[0_0_15px_#FFD700]" : "bg-white/10"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
