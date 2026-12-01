export function parseInput(textInput) {
  const [rawRanges, rawIds] = textInput.trim().split('\n\n');

  const ranges = rawRanges.split('\n').map((r) => r.split('-').map(Number));
  const ids = rawIds.split('\n').map(Number);

  console.log('ranges =', ranges);
  console.log('ids =', ids);

  return [ranges, ids];
}
