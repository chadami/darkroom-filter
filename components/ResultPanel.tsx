import React from 'react';
import { FilterValues, Correction } from '../types';
import { getOptimizedPack } from '../utils/colorScience';
import { ArrowRight, Info } from 'lucide-react';

interface ResultPanelProps {
  startFilter: FilterValues;
  accumulatedCorrection: Correction;
  stepSize: number;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({
  startFilter,
  accumulatedCorrection,
  stepSize
}) => {
  // 1. Calculate Raw Total
  const rawTotal = {
    y: startFilter.y + accumulatedCorrection.y,
    m: startFilter.m + accumulatedCorrection.m,
    c: startFilter.c 
  };

  // 2. Optimize (Remove ND)
  const finalPack = getOptimizedPack(rawTotal);
  
  // 3. Calculate Normalized Adjustment (Final - Initial)
  // This shows the user what effectively changed after ND removal
  const effectiveChange = {
    y: finalPack.y - startFilter.y,
    m: finalPack.m - startFilter.m,
    c: finalPack.c - startFilter.c
  };

  const formatVal = (val: number) => {
    const v = Math.round(val * 10) / 10;
    return v > 0 ? `+${v}` : v;
  };

  return (
    <div className="bg-darkroom-panel border-t border-darkroom-border p-4 md:p-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-between">
        
        {/* Status Indicator */}
        <div className="flex flex-col gap-1 min-w-[150px]">
          <span className="text-gray-400 text-xs uppercase tracking-widest font-bold">Precision</span>
          <div className="flex items-baseline gap-2">
             <span className="text-2xl font-mono text-darkroom-accent">{stepSize}</span>
             <span className="text-sm text-gray-500">units/click</span>
          </div>
          <div className="w-full bg-gray-800 h-1.5 mt-2 rounded-full overflow-hidden">
             {/* Progress bar logic: 15->33%, 5->66%, 2->100% */}
             <div 
                className="h-full bg-darkroom-accent transition-all duration-500"
                style={{ width: stepSize === 15 ? '33%' : stepSize === 5 ? '66%' : '100%' }}
             />
          </div>
        </div>

        {/* Correction Summary */}
        <div className="flex items-center gap-4 bg-black/20 p-4 rounded-lg border border-white/5">
           <div className="text-right">
             <div className="text-xs text-gray-500 uppercase">Adjustment</div>
             <div className="text-sm font-mono text-gray-300">
               Y: {formatVal(accumulatedCorrection.y)} <br/>
               M: {formatVal(accumulatedCorrection.m)}
             </div>
           </div>
           
           <ArrowRight className="text-gray-600" />
           
           <div className="text-left">
             <div className="text-xs text-gray-500 uppercase">Effective Shift</div>
             <div className="text-sm font-mono text-white">
                <span className={effectiveChange.y !== 0 ? 'text-yellow-400' : 'text-gray-600'}>
                    Y {formatVal(effectiveChange.y)}
                </span>
                <span className="mx-2 opacity-30">|</span>
                <span className={effectiveChange.m !== 0 ? 'text-pink-400' : 'text-gray-600'}>
                    M {formatVal(effectiveChange.m)}
                </span>
                <span className="mx-2 opacity-30">|</span>
                <span className={effectiveChange.c !== 0 ? 'text-cyan-400' : 'text-gray-600'}>
                    C {formatVal(effectiveChange.c)}
                </span>
             </div>
           </div>
        </div>

        {/* Final Recommendation (Big) */}
        <div className="text-center md:text-right">
            <h3 className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-2">
                New Enlarger Setting
            </h3>
            <div className="flex gap-4 text-3xl md:text-4xl font-black font-mono tracking-tight">
                <div className="text-yellow-500">
                    <span className="text-sm text-gray-600 block font-sans font-normal">Yellow</span>
                    {finalPack.y}
                </div>
                <div className="text-pink-500">
                    <span className="text-sm text-gray-600 block font-sans font-normal">Magenta</span>
                    {finalPack.m}
                </div>
                <div className={`text-cyan-500 ${finalPack.c === 0 ? 'opacity-40' : ''}`}>
                    <span className="text-sm text-gray-600 block font-sans font-normal">Cyan</span>
                    {finalPack.c}
                </div>
            </div>
            {finalPack.removedNeutralDensity > 0 && (
                <div className="flex items-center justify-end gap-1 mt-2 text-xs text-gray-500">
                    <Info className="w-3 h-3" />
                    <span>-{finalPack.removedNeutralDensity} ND Removed</span>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};
