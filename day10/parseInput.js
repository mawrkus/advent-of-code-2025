export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => {
      const [, rawIndicatorLights, rawButtonWirings, rawJoltage] = line.match(
        /\[([.#]+)\] ([\d,() ]+) {([\d,]+)}/
      );

      const binaryLights = rawIndicatorLights
        .split('')
        .reverse()
        .reduce((acc, c) => (c === '.' ? '0' + acc : '1' + acc), '');

      const lights = {
        binary: binaryLights,
        decimal: parseInt(binaryLights, 2),
      };

      const buttons = rawButtonWirings.split(' ').map((w) => {
        const [, rawDigits] = w.match(/\(([\d,]+)\)/);
        const digits = rawDigits.split(',').map(Number);

        const binary = digits
          .reduce((acc, d) => {
            acc[d] = '1';
            return acc;
          }, Array(rawIndicatorLights.length).fill('0'))
          .join('');

        return {
          binary,
          decimal: parseInt(binary, 2),
          digits,
        };
      });

      const joltage = rawJoltage.split(',').map((d) => Number(d));

      console.log('lights', lights);
      console.log('buttons', buttons);
      console.log('joltage', joltage);
      console.log();

      return {
        lights,
        buttons,
        joltage,
      };
    });

  // console.log(input);

  return input;
}
