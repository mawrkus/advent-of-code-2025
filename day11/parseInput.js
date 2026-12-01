export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => {
      const [name, rawOutputs] = line.split(': ');
      const outputs = rawOutputs.split(' ');
      return {
        name,
        outputs,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name))
    .reduce((acc, n) => {
      acc.set(n.name, n);
      return acc;
    }, new Map());

  console.log(input);

  return input;
}
