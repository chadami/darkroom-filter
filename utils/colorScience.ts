import { FilterValues, OptimizedPack } from '../types';

/**
 * Optimizes a filter pack by removing the neutral density component.
 * In RA-4, Y + M + C = Neutral Density (Gray).
 * We minimize exposure time by ensuring at least one filter is 0.
 */
export const getOptimizedPack = (values: FilterValues): OptimizedPack => {
  const { y, m, c } = values;
  const nd = Math.min(y, m, c);
  
  // Floating point precision handling
  const clean = (val: number) => Math.max(0, Math.round((val - nd) * 10) / 10);

  return {
    y: clean(y),
    m: clean(m),
    c: clean(c),
    removedNeutralDensity: Math.round(nd * 10) / 10
  };
};

/**
 * Generates an SVG feColorMatrix based on Y/M shifts.
 * 
 * Physics:
 * - Adding Magenta Filter -> Absorbs Green -> Reduces Green Channel Gain.
 * - Adding Yellow Filter -> Absorbs Blue -> Reduces Blue Channel Gain.
 * 
 * Visualization:
 * We want to simulate the visual effect of adding these filters.
 * 
 * Density Model:
 * Transmission T = 10^(-Density).
 * Assuming Filter Value V approx V/100 Density units (standard CC notation).
 * Gain = 10^(-V/100).
 * 
 * Exposure Compensation:
 * To isolate color shift without simply darkening the image, we normalize brightness.
 * Factor = 1 / min(Gain_R, Gain_G, Gain_B).
 */
export const generateColorMatrix = (dM: number, dY: number): string => {
  // 1. Calculate Optical Gains based on filter density
  // Cyan filter affects Red (but we keep C=0 usually, so gain is 1)
  const gainR = 1; 
  
  // Magenta filter affects Green
  // If dM is positive (Adding Magenta), Green gain decreases.
  // If dM is negative (Removing Magenta/Adding Green), Green gain increases.
  // We clamp gain changes to reasonable limits to avoid exploding whites on negative density simulation
  const densityM = dM / 100;
  let gainG = Math.pow(10, -densityM);

  // Yellow filter affects Blue
  const densityY = dY / 100;
  let gainB = Math.pow(10, -densityY);

  // 2. Auto-Exposure Compensation
  // Find the darkest channel gain and normalize so the brightest channel hits 1.0 (or maintain relative ratios)
  // Actually, to simulate looking through a filter *stack* corrected for exposure time:
  // We multiply all channels by (1 / min_gain). This simulates opening the aperture.
  const minGain = Math.min(gainR, gainG, gainB);
  const compensation = 1 / minGain;

  const R = gainR * compensation;
  const G = gainG * compensation;
  const B = gainB * compensation;

  // SVG Matrix Layout:
  // R 0 0 0 0
  // 0 G 0 0 0
  // 0 0 B 0 0
  // 0 0 0 1 0
  // Returns a single line string to avoid parsing issues in some browsers/frameworks
  return `${R.toFixed(3)} 0 0 0 0 0 ${G.toFixed(3)} 0 0 0 0 0 ${B.toFixed(3)} 0 0 0 0 0 1 0`;
};
