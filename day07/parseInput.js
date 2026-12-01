export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(''));

  const startX = input[0].indexOf('S');

  console.log(input);
  console.log('startX =', startX);

  return [input, startX];
}
