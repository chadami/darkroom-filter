import React, { useState, useCallback, useEffect } from 'react';
import { FilterValues, Correction } from './types';
import { STEP_SIZES, GRID_LAYOUT } from './constants';
import { InputPanel } from './components/InputPanel';
import { GridNode } from './components/GridNode';
import { ResultPanel } from './components/ResultPanel';
import { HoverPreview } from './components/HoverPreview';

// Default Placeholder image if none selected
const PLACEHOLDER_IMAGE = "https://picsum.photos/800/800"; 

interface HoverState {
  yOffset: number;
  xOffset: number;
  label: string;
}

const App: React.FC = () => {
  // --- State ---
  const [image, setImage] = useState<string | null>(null);
  
  const [startFilter, setStartFilter] = useState<FilterValues>({ y: 0, m: 0, c: 0 });
  const [accumulatedCorrection, setAccumulatedCorrection] = useState<Correction>({ y: 0, m: 0 });
  const [stepIndex, setStepIndex] = useState<number>(0);
  const currentStepSize = STEP_SIZES[stepIndex];

  // Hover State
  const [hoveredNode, setHoveredNode] = useState<HoverState | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // --- Handlers ---

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    // Only update if we have a hovered node to avoid excessive renders, 
    // or throttle if performance issues arise.
    if (hoveredNode) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
  }, [hoveredNode]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        setImage(evt.target?.result as string);
      };
      reader.readAsDataURL(file);
      handleReset();
    }
  };

  const handleFilterChange = (key: keyof FilterValues, value: number) => {
    setStartFilter(prev => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setAccumulatedCorrection({ y: 0, m: 0 });
    setStepIndex(0);
  };

  const handleGridClick = useCallback((yOffset: number, xOffset: number) => {
    const addedM = yOffset * currentStepSize;
    const addedY = xOffset * currentStepSize;

    setAccumulatedCorrection(prev => ({
      y: prev.y + addedY,
      m: prev.m + addedM
    }));

    if (stepIndex < STEP_SIZES.length - 1) {
      setStepIndex(prev => prev + 1);
    }
  }, [currentStepSize, stepIndex]);

  const displayImage = image || PLACEHOLDER_IMAGE;

  return (
    <div 
      className="min-h-screen bg-darkroom-bg flex flex-col md:flex-row overflow-hidden font-sans text-gray-200"
      onMouseMove={handleMouseMove}
    >
      {/* Tooltip Popup */}
      {hoveredNode && (
        <HoverPreview 
          imageSrc={displayImage}
          baseY={accumulatedCorrection.y}
          baseM={accumulatedCorrection.m}
          deltaY={hoveredNode.xOffset * currentStepSize}
          deltaM={hoveredNode.yOffset * currentStepSize}
          label={hoveredNode.label}
          mousePos={mousePos}
        />
      )}

      {/* Sidebar / Input Panel */}
      <div className="w-full md:w-80 flex-shrink-0 z-20 shadow-xl">
        <InputPanel 
          startFilter={startFilter}
          onFilterChange={handleFilterChange}
          onImageUpload={handleImageUpload}
          onReset={handleReset}
          hasImage={!!image}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col h-screen overflow-hidden relative">
        
        {/* Header */}
        <header className="bg-black/40 backdrop-blur-md border-b border-darkroom-border p-4 flex items-center justify-between z-10">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">RA-4 <span className="text-darkroom-accent">Digital Ringaround</span></h1>
            <p className="text-xs text-gray-500 hidden sm:block">Analyze prints • Correct color casts • Save paper</p>
          </div>
          <div className="text-xs text-right text-gray-500">
             <div className="font-mono">Current Simulation</div>
             <div className="text-white">Click the best neutral image</div>
          </div>
        </header>

        {/* The Grid Container */}
        <div className="flex-grow overflow-auto p-4 flex items-center justify-center bg-[#121212]">
          <div className="relative w-full max-w-3xl aspect-square md:aspect-auto md:h-full max-h-[800px] grid grid-rows-3 gap-2 md:gap-4 p-2">
            {GRID_LAYOUT.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-3 gap-2 md:gap-4">
                {row.map((node, colIndex) => {
                  const isCenter = node.xOffset === 0 && node.yOffset === 0;
                  return (
                    <GridNode
                      key={`${rowIndex}-${colIndex}`}
                      imageSrc={displayImage}
                      label={node.label}
                      baseY={accumulatedCorrection.y}
                      baseM={accumulatedCorrection.m}
                      deltaY={node.xOffset * currentStepSize}
                      deltaM={node.yOffset * currentStepSize}
                      isCenter={isCenter}
                      onClick={() => handleGridClick(node.yOffset, node.xOffset)}
                      onMouseEnter={(e) => {
                        setMousePos({ x: e.clientX, y: e.clientY });
                        setHoveredNode({
                          yOffset: node.yOffset,
                          xOffset: node.xOffset,
                          label: node.label
                        });
                      }}
                      onMouseLeave={() => setHoveredNode(null)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Results Footer */}
        <div className="flex-shrink-0 z-20 relative shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
           <ResultPanel 
             startFilter={startFilter}
             accumulatedCorrection={accumulatedCorrection}
             stepSize={currentStepSize}
           />
        </div>

      </div>
    </div>
  );
};

export default App;
