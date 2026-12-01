import { DIRS8 } from '../helpers/dirs.js';
import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';
import { COLORS, displayMapFactory } from '../helpers/map.js';

const displayMap = displayMapFactory({
  '@': COLORS.WHITE,
  '.': COLORS.GRAY,
});

function countAdjacent(x, y, map) {
  let count = 0;
  for (const [incX, incY] of DIRS8) {
    if (map[y + incY]?.[x + incX] === '@') {
      count += 1;
    }
  }
  return count;
}

function solve(input) {
  let output = 0;
  const map = input;

  displayMap(map);

  let removeCount;

  do {
    removeCount = 0;

    for (let y = 0; y < map.length; y += 1) {
      for (let x = 0; x < map[0].length; x += 1) {
        if (map[y][x] === '@') {
          const count = countAdjacent(x, y, map);
          if (count < 4) {
            map[y][x] = '.';
            removeCount += 1;
          }
        }
      }
    }

    output += removeCount;
    // displayMap(map);
  } while (removeCount > 0);

  displayMap(map);

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
