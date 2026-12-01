export const logCircuit = (prefix, c, boxes) =>
  console.log(
    prefix,
    [...c].map((i) => boxes[i])
  );
