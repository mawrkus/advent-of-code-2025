export const DIRS4 = [
  ['>', [+1, 0]],
  ['^', [0, -1]],
  ['<', [-1, 0]],
  ['v', [0, +1]],
];

export const DIR_SYMBOLS_TO_DIR4 = {
  '>': 0,
  '^': 1,
  '<': 2,
  'v': 3,
};

export const DIRS8 = [
  [+1, 0],
  [0, -1],
  [+1, -1],
  [-1, -1],
  [-1, 0],
  [-1, +1],
  [0, +1],
  [+1, +1],
];

export const wrapDir = (n) => ((n %= 4) < 0 ? n + 4 : n);
export const oppositeDir = (dir) => wrapDir(dir + 2);
