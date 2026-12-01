import { loadInput } from '../helpers/loadInput.js';
import { createPairs } from './helpers/createPairs.js';
import { parseInput } from './parseInput.js';

const [, , useDataFrom = 'sample'] = process.argv;

function search(i, j, circuits) {
  let status = 'create';
  let todos = [];

  for (const c of circuits.filter((c) => c.size > 1)) {
    if (!c.has(i) && !c.has(j)) {
      continue;
    }

    if (c.has(i) && c.has(j)) {
      status = 'noop';
      break;
    }

    if (c.has(i)) {
      status = 'add';
      todos.push({ circuit: c, index: j });
    } else if (c.has(j)) {
      status = 'add';
      todos.push({ circuit: c, index: i });
    }

    if (todos.length === 2) {
      status = 'merge';
      break;
    }
  }

  return { status, todos };
}

function solve(input) {
  let output = 0;

  const boxes = input;
  const pairs = createPairs(boxes);

  let circuits = boxes.map((_, i) => new Set([i]));
  let pair;

  while (true) {
    if (circuits.length === 1 && circuits[0].size === boxes.length) {
      break;
    }

    pair = pairs.pop();

    const [i, j] = pair;
    const { status, todos } = search(i, j, circuits);

    // both boxes are already in the same circuit
    if (status === 'noop') {
      continue;
    }

    // remove boxes
    circuits = circuits.filter((c) => c.size > 1 || (!c.has(i) && !c.has(j)));

    // no boxes found in existing circuits
    if (status === 'create') {
      circuits.push(new Set(pair));
      continue;
    }

    // single box found in a circuit
    if (status === 'add') {
      todos[0].circuit.add(todos[0].index);
      continue;
    }

    // both boxes found in different circuits
    if (status === 'merge') {
      const [{ circuit: c1 }, { circuit: c2 }] = todos;
      circuits = circuits.filter((c) => c !== c1 && c !== c2);
      circuits.push(c1.union(c2));
      continue;
    }

    throw new Error(`Invalid status "${status}"!`);
  }

  const [b1, b2] = [boxes[pair[0]], boxes[pair[1]]];

  output = b1[0] * b2[0];

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
