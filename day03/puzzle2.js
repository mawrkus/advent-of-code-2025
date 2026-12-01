import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

const computeJoltage = (joltage) =>
  joltage.reduce(
    (acc, digit, i) => acc + digit * 10 ** (joltage.length - i - 1),
    0
  );

function solve(input) {
  let output = 0;

  const BATTERIES_COUNT = 12;

  for (const bank of input) {
    console.log('bank =', bank);

    let joltage = [];

    for (let i = 0; i < bank.length; i += 1) {
      const digit = bank[i];

      const jStart =
        i + BATTERIES_COUNT <= bank.length
          ? 0
          : i + BATTERIES_COUNT - bank.length;

      for (let j = jStart; j < joltage.length; j += 1) {
        if (digit > joltage[j]) {
          joltage = joltage.slice(0, j);
          break;
        }
      }

      if (joltage.length < BATTERIES_COUNT) {
        joltage.push(digit);
      }
    }

    console.log('joltage →', joltage);
    output += computeJoltage(joltage);
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
