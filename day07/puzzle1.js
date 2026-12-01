import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';
import { COLORS, displayMapFactory } from '../helpers/map.js';

const displayMap = displayMapFactory({
  'S': COLORS.RED,
  '^': COLORS.BLUE,
  '|': COLORS.WHITE,
  '.': COLORS.GRAY,
  'x': COLORS.GREEN,
});

function solve(input) {
  let output = 0;

  const [diagram, startX] = input;

  displayMap(diagram);

  let [x, y] = [startX, 1];
  let beams = new Set([x]);

  while (y < diagram.length) {
    const newBeams = new Set();

    for (const x of beams) {
      if (diagram[y][x] === '^') {
        newBeams.add(x - 1);
        diagram[y][x - 1] = '|';

        newBeams.add(x + 1);
        diagram[y][x + 1] = '|';

        output += 1;
      } else {
        newBeams.add(x);
        diagram[y][x] = '|';
      }
    }

    beams = newBeams;
    y += 1;
  }

  displayMap(diagram);

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
