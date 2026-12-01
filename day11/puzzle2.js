import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function explore(map, node, end, memo = new Map()) {
  if (memo.has(node.name)) {
    return memo.get(node.name);
  }

  let count = 0;

  for (const n of node.outputs) {
    if (end !== 'out' && n === 'out') {
      break;
    }

    count += n === end ? 1 : explore(map, map.get(n), end, memo);
  }

  memo.set(node.name, count);

  return count;
}

function solve(input) {
  let output = 0;

  const map = input;

  output =
    explore(map, map.get('svr'), 'fft') *
    explore(map, map.get('fft'), 'dac') *
    explore(map, map.get('dac'), 'out');

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
