export function parseInput(textInput, part) {
  const rows = textInput.split('\n').filter(Boolean);
  const input = [];

  if (part === 1) {
    const copyToColumn = (input, arr, pos) => {
      for (let y = 0; y < arr.length; y += 1) {
        input[y] ||= [];
        input[y][pos] = arr[y];
      }
    };

    // parse all the rows except the last one (which contains the operators)
    for (let y = 0; y < rows.length - 1; y += 1) {
      // parse the numbers from the current row and copy them to the column at i+1 in the input
      // (the 1st column will be filled with operators - see below)
      const numbers = rows[y].match(/[0-9]+/g).map(Number);
      copyToColumn(input, numbers, y + 1);
    }

    // parse the operators from the last row and copy them to the 1st column in the input
    const operators = rows[rows.length - 1].match(/(\*|\+)/g);
    copyToColumn(input, operators, 0);
  }

  if (part === 2) {
    let z = 0;

    // parse from right to left
    for (let x = rows[0].length - 1; x >= 0; x -= 1) {
      let number = '';

      // parse from top to bottom
      for (let y = 0; y < rows.length - 1; y += 1) {
        number += rows[y][x];
      }

      // skip empty columns ; create a new row in the input
      number = number.trim();
      if (!number) {
        z += 1;
        continue;
      }

      input[z] ||= [];
      input[z].push(Number(number));

      const last = rows[rows.length - 1][x];
      if (last === '*' || last === '+') {
        input[z].unshift(last);
      }
    }
  }

  console.log('input part', part, input);
  return input;
}
