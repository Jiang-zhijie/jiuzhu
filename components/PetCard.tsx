
import React from 'react';
import { Heart, Info, MapPin, CheckCircle, Clock } from 'lucide-react';
import { Pet } from '../types';

interface PetCardProps {
  pet: Pet;
  onSelect: (pet: Pet) => void;
  isFavorite: boolean;
  onToggleFavorite: (petId: string) => void;
}

const PetCard: React.FC<PetCardProps> = ({ pet, onSelect, isFavorite, onToggleFavorite }) => {
  const isAdopted = pet.status === 'adopted';
  const isPending = pet.status === 'pending';

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(pet.id);
  };

  return (
    <div 
      className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100 ${isAdopted ? 'opacity-90' : ''}`}
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pet.image} 
          alt={pet.name} 
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${isAdopted ? 'grayscale' : ''}`}
        />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isAdopted && (
            <span className="bg-green-500/90 backdrop-blur text-white text-[10px] px-3 py-1.5 rounded-full uppercase tracking-wider font-black flex items-center gap-1 shadow-lg">
              <CheckCircle className="h-3 w-3" /> 领养成功
            </span>
          )}
          {isPending && (
            <span className="bg-orange-500/90 backdrop-blur text-white text-[10px] px-3 py-1.5 rounded-full uppercase tracking-wider font-black flex items-center gap-1 shadow-lg">
              <Clock className="h-3 w-3" /> 审核中
            </span>
          )}
        </div>

        <div className="absolute top-4 right-4">
          <button 
            onClick={handleFavoriteClick}
            className={`p-2.5 rounded-full transition-all duration-300 ${
              isFavorite 
              ? 'bg-red-500 text-white shadow-lg shadow-red-200 scale-110' 
              : 'bg-white/80 backdrop-blur text-slate-400 hover:text-red-500 hover:bg-white'
            }`}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 flex gap-2">
          {pet.tags.slice(0, 2).map((tag, idx) => (
            <span key={idx} className="bg-slate-900/60 backdrop-blur text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              {pet.name}
              {isAdopted && <CheckCircle className="h-4 w-4 text-green-500" />}
            </h3>
            <p className="text-sm text-slate-500">{pet.breed} • {pet.age} • {pet.gender}</p>
          </div>
        </div>
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {pet.description}
        </p>
        <div className="flex items-center text-xs text-slate-400 mb-4">
          <MapPin className="h-3 w-3 mr-1" />
          <span>温暖家园上海中心</span>
        </div>
        <button 
          onClick={() => onSelect(pet)}
          className={`w-full py-2.5 font-semibold rounded-xl border transition-all flex items-center justify-center gap-2 ${
            isAdopted 
            ? 'bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100' 
            : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-500'
          }`}
        >
          <Info className="h-4 w-4" />
          {isAdopted ? '查看回顾' : isPending ? '查看审核进度' : '查看详情'}
        </button>
      </div>
    </div>
  );
};

export default PetCard;
