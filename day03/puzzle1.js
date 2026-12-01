import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;

  for (const bank of input) {
    console.log('bank', bank);

    let joltage = [bank[0], bank[1]];
    let i = 1;

    for (; i < bank.length - 1; i += 1) {
      if (bank[i] > joltage[0]) {
        joltage = [bank[i], bank[i + 1]];
        continue;
      }

      if (bank[i] > joltage[1]) {
        joltage[1] = bank[i];
      }
    }

    if (bank[i] > joltage[1]) {
      joltage[1] = bank[i];
    }

    console.log('joltage →', joltage);
    output += joltage[0] * 10 + joltage[1];
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
