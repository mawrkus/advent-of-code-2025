export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(',').map(Number));

  console.log('junction boxes', input);

  return input;
}
