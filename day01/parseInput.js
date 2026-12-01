export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => {
      const [, dir, rawDistance] = line.match(/(R|L)(\d+)/);
      return [dir, Number(rawDistance)];
    });

  console.log(input);

  return input;
}
