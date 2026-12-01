import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;
  const worksheet = input;

  const ops = {
    '*': (a, b) => a * b,
    '+': (a, b) => a + b,
  };

  for (const line of worksheet) {
    const [op, ...numbers] = line;
    const fn = ops[op];
    output += numbers.reduce((acc, n) => fn(acc, n), op === '*' ? 1 : 0);
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput, 1));

console.log('→', output);
