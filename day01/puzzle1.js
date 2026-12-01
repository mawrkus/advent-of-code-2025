import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;
  let dialPos = 50;

  for (const [dir, distance] of input) {
    dialPos += dir === 'R' ? +distance : -distance;
    dialPos = ((dialPos % 100) + 100) % 100;

    if (dialPos === 0) {
      output += 1;
    }
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
