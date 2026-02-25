
import React from 'react';
import { Heart, Search, Sparkles } from 'lucide-react';

interface HeroProps {
  onAction: () => void;
  onDonateAction: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAction, onDonateAction }) => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[500px] h-[500px] bg-orange-100 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[400px] h-[400px] bg-blue-100 rounded-full blur-[100px] opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 text-[10px] font-black mb-6 border border-orange-100 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 mr-2" />
              发现您的命定伴侣
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-8 tracking-tighter">
              领养，<span className="text-orange-500">不只</span>是拯救生命 更是开启<span className="text-orange-500 underline decoration-orange-200 decoration-4 underline-offset-4">一段缘分</span>
            </h1>
            <p className="text-lg text-slate-500 mb-10 max-w-lg mx-auto md:mx-0 font-medium leading-relaxed">
              成千上万可爱的流浪动物正在寻找温暖的家。这里有属于你的那个它。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={onAction}
                className="px-8 py-4 bg-slate-900 text-white rounded-xl font-black text-lg shadow-lg shadow-slate-200 hover:bg-orange-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2.5"
              >
                <Search className="h-5 w-5" />
                立即寻找
              </button>
              <button 
                onClick={onDonateAction}
                className="px-8 py-4 bg-white text-slate-800 rounded-xl font-black text-lg border-2 border-slate-100 hover:border-orange-200 transition-all flex items-center justify-center gap-2.5 shadow-sm transform hover:scale-105 active:scale-95"
              >
                <Heart className="h-5 w-5 text-red-500" />
                联系支持
              </button>
            </div>
            
            <div className="mt-10 flex items-center justify-center md:justify-start space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i} 
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm" 
                    src={`https://picsum.photos/200/200?random=${i + 10}`} 
                    alt="Happy Adopter" 
                  />
                ))}
              </div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                <span className="font-black text-slate-900 text-lg">500+</span> 成功案例
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-xl border-[8px] border-white transform md:rotate-1 hover:rotate-0 transition-transform duration-700 ease-out max-w-sm mx-auto md:max-w-none">
              <img 
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=800&q=80" 
                alt="Happy Dog" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
