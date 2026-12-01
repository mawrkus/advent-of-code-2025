import { loadInput } from '../helpers/loadInput.js';
import { parseInput } from './parseInput.js';

const pressDecimalButton = (lights, button) => {
  const nextLights = lights ^ button;
  return nextLights;
};

function findFewestPresses(lights, buttons) {
  let current = {
    lights: lights.decimal,
    distance: 0,
    tentativeDistance: 0,
    path: [],
  };

  const visited = new Set();
  const neighbours = new Map();
  const priorityQueue = new Map();

  while (current.lights) {
    visited.add(current.lights);

    for (
      let buttonIndex = 0, lastButtonIndex = current.path.at(-1);
      buttonIndex < buttons.length;
      buttonIndex += 1
    ) {
      if (buttonIndex === lastButtonIndex) {
        continue;
      }

      const nextLights = pressDecimalButton(
        current.lights,
        buttons[buttonIndex].decimal
      );

      if (visited.has(nextLights)) {
        continue;
      }

      let neighbour;

      if (!neighbours.has(nextLights)) {
        neighbour = {
          lights: nextLights,
          distance: 1,
          tentativeDistance: Number.POSITIVE_INFINITY,
          path: [...current.path, buttonIndex],
        };
        neighbours.set(nextLights, neighbour);
      } else {
        neighbour = neighbours.get(nextLights);
      }

      const tentativeDistance = current.tentativeDistance + neighbour.distance;

      if (tentativeDistance < neighbour.tentativeDistance) {
        neighbour.tentativeDistance = tentativeDistance;
        priorityQueue.set(nextLights, neighbour);
      }
    }

    priorityQueue.delete(current.lights);

    let next = null;
    let smallestDistance = Number.POSITIVE_INFINITY;

    for (const d of priorityQueue.values()) {
      if (d.tentativeDistance < smallestDistance) {
        smallestDistance = d.tentativeDistance;
        next = d;
      }
    }

    current = next;
  }

  return current.path;
}

function solve(input) {
  let output = 0;

  for (const { lights, buttons } of input) {
    const path = findFewestPresses(lights, buttons);
    console.log('path (%d) →', path.length, path);
    output += path.length;
  }

  return output;
}

const textInput = await loadInput(import.meta.dirname);
const output = solve(parseInput(textInput));

console.log('→', output);
