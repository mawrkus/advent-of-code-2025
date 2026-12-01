import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;
  const [ranges] = input;

  ranges.sort((r1, r2) => r1[0] - r2[0]);
  console.log('\nsorted ranges =', ranges);

  const mergedRanges = [];

  for (let i = 0; i < ranges.length; i += 1) {
    let [low1, high1] = ranges[i];
    let j = i + 1;
    let r2 = ranges[j];

    while (j < ranges.length && high1 >= r2[0]) {
      high1 = Math.max(high1, r2[1]);
      j += 1;
      r2 = ranges[j];
    }

    mergedRanges.push([low1, high1]);
    i = j - 1;
  }

  console.log('final ranges', mergedRanges);

  output = mergedRanges.reduce((acc, [l, h]) => h - l + 1 + acc, 0);

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
