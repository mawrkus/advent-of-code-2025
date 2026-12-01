import { loadInput } from '../helpers/loadInput.js';
import { COLORS, displayMapFromPoints } from '../helpers/map.js';
import { parseInput } from './parseInput.js';

const charsMap = {
  tile: { char: '#', color: COLORS.RED },
  empty: { char: '.', color: COLORS.GRAY },
};

function solve(input) {
  let output = 0;

  const positions = input;

  let maxArea = Number.NEGATIVE_INFINITY;
  let maxTiles = [];

  for (let i = 0; i < positions.length - 1; i += 1) {
    const [x1, y1] = positions[i];

    for (let j = i + 1; j < positions.length; j += 1) {
      const [x2, y2] = positions[j];
      const area = (Math.abs(x2 - x1) + 1) * (Math.abs(y2 - y1) + 1);

      if (area > maxArea) {
        maxArea = area;
        maxTiles = [i, j];
      }
    }
  }

  const [pos1, pos2] = [positions[maxTiles[0]], positions[maxTiles[1]]];

  // const corner1 = [pos1[0], pos2[1]];
  // const corner2 = [pos2[0], pos1[1]];
  // displayMapFromPoints([...positions, pos1, pos2], {
  //   ...charsMap,
  //   pos: {
  //     [pos1]: { char: '#', color: COLORS.BLUE },
  //     [pos2]: { char: '#', color: COLORS.BLUE },
  //     [corner1]: { char: 'O', color: COLORS.BLUE },
  //     [corner2]: { char: 'O', color: COLORS.BLUE },
  //   },
  // });
  console.log('max area =', maxArea, 'for tiles', [pos1, pos2]);

  output = maxArea;

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
