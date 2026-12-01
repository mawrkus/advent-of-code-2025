import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

function solve(input) {
  let output = 0;

  for (let [lowStr, highStr] of input) {
    // skip if both limits have the same odd length
    if (
      lowStr.length === highStr.length &&
      lowStr.length % 2 &&
      highStr.length % 2
    ) {
      continue;
    }

    // adjust any limit with odd length
    // e.g. 95-115 => 95-99 or 998-1012 => 1000-1012
    const low = lowStr.length % 2 ? 10 ** lowStr.length : Number(lowStr);
    const high =
      highStr.length % 2
        ? Number(highStr) - (Number(highStr) % (10 ** lowStr.length - 1))
        : Number(highStr);

    // find the first repetition
    for (let i = low; i <= high; i += 1) {
      const str = String(i);
      const halfStr = str.slice(0, str.length / 2);
      if (halfStr !== str.slice(str.length / 2)) {
        continue;
      }

      // retrieve all repetitions within the range
      for (
        let half = Number(halfStr), whole = i;
        whole <= high;
        half += 1, whole = Number(String(half) + String(half))
      ) {
        output += whole;
      }
      break;
    }
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
