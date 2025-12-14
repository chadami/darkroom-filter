import React, { useMemo } from 'react';
import { generateColorMatrix } from '../utils/colorScience';

interface HoverPreviewProps {
  imageSrc: string;
  baseY: number;
  baseM: number;
  deltaY: number;
  deltaM: number;
  label: string;
  mousePos: { x: number, y: number };
}

export const HoverPreview: React.FC<HoverPreviewProps> = ({
  imageSrc,
  baseY,
  baseM,
  deltaY,
  deltaM,
  label,
  mousePos
}) => {
  // Use a separate ID for the preview filter
  const filterId = `preview_filter_${deltaY}_${deltaM}`;
  
  const totalM = baseM + deltaM;
  const totalY = baseY + deltaY;

  const matrix = useMemo(() => generateColorMatrix(totalM, totalY), [totalM, totalY]);

  // Determine tooltip position relative to mouse to keep it on screen
  // Default to bottom-right of cursor, flip if too close to edge
  // Simple logic: If x > windowWidth / 2, show left. Else right.
  const showLeft = mousePos.x > window.innerWidth / 2;
  const showTop = mousePos.y > window.innerHeight / 2;

  const style: React.CSSProperties = {
    position: 'fixed',
    top: mousePos.y + (showTop ? -320 : 20),
    left: mousePos.x + (showLeft ? -320 : 20),
    zIndex: 100,
  };

  return (
    <div 
      className="pointer-events-none w-[300px] h-[300px] bg-black border-2 border-darkroom-accent shadow-2xl rounded-lg overflow-hidden flex flex-col"
      style={style}
    >
      <div className="relative flex-grow overflow-hidden bg-darkroom-panel">
         <svg className="absolute w-0 h-0 block">
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values={matrix} />
            </filter>
         </svg>
         <img 
            src={imageSrc} 
            alt="Preview"
            crossOrigin="anonymous"
            className="w-full h-full object-cover"
            style={{ filter: `url(#${filterId})` }}
         />
      </div>
      <div className="bg-darkroom-accent text-white text-xs font-bold p-2 text-center uppercase tracking-wider">
         {label}
      </div>
      <div className="bg-black text-gray-400 text-[10px] p-1 text-center font-mono border-t border-white/10">
         Correction: {deltaY > 0 ? '+' : ''}{deltaY}Y  {deltaM > 0 ? '+' : ''}{deltaM}M
      </div>
    </div>
  );
};
