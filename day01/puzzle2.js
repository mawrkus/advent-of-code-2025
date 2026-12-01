import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;
  let dialPos = 50;

  for (const [dir, distance] of input) {
    if (dir === 'R') {
      output += Math.trunc((dialPos + distance) / 100);
    } else {
      output += Math.trunc(
        ((dialPos !== 0 ? 100 - dialPos : 0) + distance) / 100
      );
    }

    dialPos += dir === 'R' ? +distance : -distance;
    dialPos = ((dialPos % 100) + 100) % 100;
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
