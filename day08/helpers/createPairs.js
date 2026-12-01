const distance = ([x1, y1, z1], [x2, y2, z2]) =>
  (x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2;

export const createPairs = (boxes) => {
  const pairs = [];

  for (let i = 0; i < boxes.length - 1; i += 1) {
    for (let j = i + 1; j < boxes.length; j += 1) {
      pairs.push([i, j]);
    }
  }

  console.log(
    'created %d pairs out of %d junction boxes',
    pairs.length,
    boxes.length
  );

  return pairs.sort(
    ([i, j], [k, l]) =>
      distance(boxes[k], boxes[l]) - distance(boxes[i], boxes[j])
  );
};
