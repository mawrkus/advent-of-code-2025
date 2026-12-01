import { COLORS, displayMapFactory } from '../helpers/map.js';
import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

const displayMap = displayMapFactory({
  'S': COLORS.RED,
  '^': COLORS.BLUE,
  '|': COLORS.WHITE,
  '.': COLORS.GRAY,
});

function tick(diagram, x, y, timelinesCount = 1, memo = new Map()) {
  if (y === diagram.length - 1) {
    return timelinesCount;
  }

  if (diagram[y][x] !== '^') {
    return tick(diagram, x, y + 1, timelinesCount, memo);
  }

  const sKey = String([x, y]);
  if (memo.has(sKey)) {
    return memo.get(sKey);
  }

  const resultAfterSplit =
    tick(diagram, x - 1, y, timelinesCount, memo) +
    tick(diagram, x + 1, y, timelinesCount, memo);

  memo.set(sKey, resultAfterSplit);

  return resultAfterSplit;
}

function solve(input) {
  let output = 0;

  const [diagram, startX] = input;
  displayMap(diagram);

  output = tick(diagram, startX, 0);

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
