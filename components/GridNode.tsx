import React, { useMemo } from 'react';
import { generateColorMatrix } from '../utils/colorScience';

interface GridNodeProps {
  imageSrc: string | null;
  baseY: number; 
  baseM: number; 
  deltaY: number;
  deltaM: number;
  label: string;
  isCenter: boolean;
  onClick: () => void;
  onMouseEnter: (e: React.MouseEvent) => void;
  onMouseLeave: () => void;
}

export const GridNode: React.FC<GridNodeProps> = ({
  imageSrc,
  baseY,
  baseM,
  deltaY,
  deltaM,
  label,
  isCenter,
  onClick,
  onMouseEnter,
  onMouseLeave
}) => {
  const safeLabel = label.replace(/[^a-zA-Z0-9]/g, '');
  const filterId = `filter_${deltaY}_${deltaM}_${safeLabel}`;
  
  const totalM = baseM + deltaM;
  const totalY = baseY + deltaY;

  const matrix = useMemo(() => generateColorMatrix(totalM, totalY), [totalM, totalY]);

  if (!imageSrc) {
    return (
      <div className="aspect-square bg-darkroom-panel border border-darkroom-border flex items-center justify-center text-xs text-gray-500">
        No Image
      </div>
    );
  }

  return (
    <div 
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`
        relative aspect-square cursor-pointer overflow-hidden group rounded-sm transition-all duration-200
        ${isCenter 
          ? 'border-4 border-darkroom-accent shadow-[0_0_15px_rgba(255,68,68,0.3)] z-10' 
          : 'border border-darkroom-border hover:border-gray-400 opacity-90 hover:opacity-100 hover:scale-[1.02] hover:z-20'
        }
      `}
    >
      <svg className="absolute w-0 h-0 block">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={matrix} />
        </filter>
      </svg>

      <img 
        src={imageSrc} 
        alt={label} 
        crossOrigin="anonymous" 
        className="w-full h-full object-cover"
        style={{ filter: `url(#${filterId})` }}
      />

      <div className={`
        absolute bottom-0 left-0 right-0 p-1 text-center text-[10px] md:text-xs font-medium tracking-wide
        bg-black/60 backdrop-blur-sm text-white
        ${isCenter ? 'bg-darkroom-accent/80' : ''}
      `}>
        {label}
      </div>
      
      <div className="absolute top-0 left-0 p-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-[10px] text-white pointer-events-none">
        {deltaY > 0 ? '+' : ''}{deltaY}Y {deltaM > 0 ? '+' : ''}{deltaM}M
      </div>
    </div>
  );
};