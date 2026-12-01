export function computeEdges(positions) {
  const verticalEdgesMap = new Map();
  const horizontalEdgesMap = new Map();

  for (let i = 0; i < positions.length; i += 1) {
    const [x1, y1] = positions[i];
    const [x2, y2] = positions[(i + 1) % positions.length];

    if (x1 === x2) {
      const edgesAtX = verticalEdgesMap.get(x1) || [];
      edgesAtX.push(y1 < y2 ? [y1, y2] : [y2, y1]);
      verticalEdgesMap.set(x1, edgesAtX);
      continue;
    }

    if (y1 === y2) {
      const edgesAtY = horizontalEdgesMap.get(y1) || [];
      edgesAtY.push(x1 < x2 ? [x1, x2] : [x2, x1]);
      horizontalEdgesMap.set(y1, edgesAtY);
      continue;
    }
  }

  const horizontalEdges = Array.from(horizontalEdgesMap).sort(
    (a, b) => a[0] - b[0]
  );
  const verticalEdges = Array.from(verticalEdgesMap).sort(
    (a, b) => a[0] - b[0]
  );

  console.log('verticalEdges', verticalEdgesMap);
  console.log('count =', verticalEdgesMap.size);
  console.log('horizontalEdges', horizontalEdgesMap);
  console.log('count =', horizontalEdgesMap.size);

  return {
    verticalEdgesMap,
    verticalEdges,
    horizontalEdgesMap,
    horizontalEdges,
  };
}
