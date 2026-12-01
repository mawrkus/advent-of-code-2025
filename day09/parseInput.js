export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(',').map(Number));

  console.log(input);

  return input;
}
