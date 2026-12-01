import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;

  const [ranges, ids] = input;

  for (const id of ids) {
    for (const [low, high] of ranges) {
      if (id >= low && id <= high) {
        output += 1;
        break;
      }
    }
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
