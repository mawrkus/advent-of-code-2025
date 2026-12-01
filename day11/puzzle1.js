import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function explore(map, node) {
  let count = 0;

  for (const n of node.outputs) {
    count += n === 'out' ? 1 : explore(map, map.get(n));
  }

  return count;
}

function solve(input) {
  let output = 0;
  const map = input;

  output = explore(map, input.get('you'));

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
