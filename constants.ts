import { GridNodeOffset } from './types';

// Step sizes for the ringaround progression
export const STEP_SIZES = [15, 5, 2];

// Grid Layout: 3x3
// CORRECTED LOGIC:
// Y-axis (Vertical): Top is +Magenta, Bottom is -Magenta (Green).
// X-axis (Horizontal): Left is -Yellow (Blue), Right is +Yellow.
export const GRID_LAYOUT: GridNodeOffset[][] = [
  // Row 1 (Top) - Positive Magenta
  [
    { yOffset: 1, xOffset: -1, label: '+M -Y (Blue-Magenta)' }, // Top-Left
    { yOffset: 1, xOffset: 0, label: '+M (Magenta)' },          // Top-Center
    { yOffset: 1, xOffset: 1, label: '+M +Y (Red)' },           // Top-Right
  ],
  // Row 2 (Center)
  [
    { yOffset: 0, xOffset: -1, label: '-Y (Blue)' },            // Mid-Left
    { yOffset: 0, xOffset: 0, label: 'Current' },               // Center
    { yOffset: 0, xOffset: 1, label: '+Y (Yellow)' },           // Mid-Right
  ],
  // Row 3 (Bottom) - Negative Magenta (Greenish)
  [
    { yOffset: -1, xOffset: -1, label: '-M -Y (Cyan)' },        // Bottom-Left
    { yOffset: -1, xOffset: 0, label: '-M (Green)' },           // Bottom-Center
    { yOffset: -1, xOffset: 1, label: '-M +Y (Yellow-Green)' }, // Bottom-Right
  ],
];