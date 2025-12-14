import React from 'react';
import { Upload, RotateCcw, Sliders } from 'lucide-react';
import { FilterValues } from '../types';

interface InputPanelProps {
  startFilter: FilterValues;
  onFilterChange: (key: keyof FilterValues, value: number) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  hasImage: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  startFilter,
  onFilterChange,
  onImageUpload,
  onReset,
  hasImage
}) => {
  return (
    <div className="bg-darkroom-panel p-4 md:p-6 border-b md:border-r border-darkroom-border flex flex-col gap-6 h-full">
      {/* Header Area */}
      <div>
        <h2 className="text-xl font-bold text-darkroom-text flex items-center gap-2">
          <Sliders className="w-5 h-5 text-darkroom-accent" />
          Settings
        </h2>
        <p className="text-xs text-gray-400 mt-1">Configure your base enlarger setup.</p>
      </div>

      {/* Image Upload */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">Test Print Image</label>
        <div className="relative group">
          <input
            type="file"
            accept="image/*"
            onChange={onImageUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className={`
            border-2 border-dashed rounded-md p-4 flex flex-col items-center justify-center transition-colors
            ${hasImage 
              ? 'border-darkroom-accent/50 bg-darkroom-accent/5' 
              : 'border-gray-600 hover:border-gray-400 hover:bg-white/5'
            }
          `}>
            <Upload className={`w-8 h-8 mb-2 ${hasImage ? 'text-darkroom-accent' : 'text-gray-400'}`} />
            <span className="text-sm text-gray-300">
              {hasImage ? 'Change Image' : 'Upload Scan/Photo'}
            </span>
          </div>
        </div>
      </div>

      {/* Filter Inputs */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-300">Current Pack (Start)</label>
        <div className="grid grid-cols-3 gap-3">
          {(['y', 'm', 'c'] as const).map((channel) => (
            <div key={channel} className="space-y-1">
              <label className="block text-xs uppercase font-bold text-gray-500 text-center">
                {channel}
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={startFilter[channel]}
                onChange={(e) => onFilterChange(channel, parseFloat(e.target.value) || 0)}
                className={`
                  w-full bg-black/30 border border-gray-700 rounded p-2 text-center text-sm text-white focus:outline-none focus:border-darkroom-accent
                  ${channel === 'y' ? 'text-yellow-400' : ''}
                  ${channel === 'm' ? 'text-pink-500' : ''}
                  ${channel === 'c' ? 'text-cyan-400' : ''}
                `}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex-grow" />

      {/* Reset Action */}
      <button
        onClick={onReset}
        className="flex items-center justify-center gap-2 w-full py-3 bg-red-900/30 hover:bg-red-900/50 text-red-200 border border-red-900/50 rounded transition-colors text-sm uppercase font-medium tracking-wider"
      >
        <RotateCcw className="w-4 h-4" />
        Reset Session
      </button>
    </div>
  );
};
