import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

const computeFactors = (number) => {
  const factors = [];
  for (let i = 0; i < number; i += 1) {
    if (number % i === 0) {
      factors.push(i);
    }
  }
  return factors;
};

function findRepetitions(low, high) {
  const repetitions = new Set();

  let current = low;
  let currentLength = String(current).length;

  while (current <= high) {
    const maxWithSameLength = Math.min(high, 10 ** currentLength - 1);

    for (const sliceLength of computeFactors(currentLength)) {
      const repeatsCount = currentLength / sliceLength;

      let slice = Number(String(current).slice(0, sliceLength));
      let repeated = Number(String(slice).repeat(repeatsCount));

      while (repeated <= maxWithSameLength) {
        if (repeated >= low) {
          repetitions.add(repeated);
        }
        slice += 1;
        repeated = Number(String(slice).repeat(repeatsCount));
      }
    }

    current = maxWithSameLength + 1;
    currentLength += 1;
  }

  console.log([low, high], '→', repetitions);

  return repetitions;
}

function solve(input) {
  let output = 0;

  for (const [lowStr, highStr] of input) {
    for (const number of findRepetitions(Number(lowStr), Number(highStr))) {
      output += number;
    }
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
