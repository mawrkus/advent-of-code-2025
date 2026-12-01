import { isSymmetrical, rotateCC } from './helpers/matrix.js';

export function parseInput(textInput) {
  const rawInput = textInput.trim().split('\n\n');

  const regions = rawInput
    .pop()
    .split('\n')
    .map((rawRegion) => {
      const [rawDims, rawQuantities] = rawRegion.split(': ');
      return {
        dims: rawDims.split('x').map(Number),
        quantities: rawQuantities.split(' ').map(Number),
      };
    });

  console.log('shapes');

  const shapes = rawInput
    .map((rawShape) => rawShape.split('\n').slice(1))
    .map((rawShape) => {
      const bitMaskBinary = rawShape
        .join('')
        .replaceAll('#', '1')
        .replaceAll('.', '0');

      const array = rawShape.map((line) => line.split(''));
      const vert = array.every(isSymmetrical);
      const horiz = rotateCC(array).every(isSymmetrical);

      const shape = {
        array,
        dims: [array[0].length, array.length],
        symmetry: {
          vert,
          horiz,
        },
        bitMaskBinary,
        bitMask: parseInt(bitMaskBinary, 2),
      };
      console.log(shape);
      return shape;
    });

  const input = {
    shapes,
    regions,
  };

  console.log('regions', regions);

  return input;
}
