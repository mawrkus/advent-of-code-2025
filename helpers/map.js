// https://gist.github.com/JBlond/2fea43a3049b38287e5e9cefc87b2124
export const COLORS = {
  RED: '\u001b[0;91m',
  GREEN: '\u001b[0;92m',
  BLUE: '\u001b[0;94m',
  WHITE: '\u001b[0;97m',
  GRAY: '\u001b[38;5;232m',
};

const ansiColor = (char, color) => (color ? `${color}${char}\u001b[0m` : char);

export const DEFAULT_COLORS_MAP = {
  '#': COLORS.WHITE,
  '.': COLORS.GRAY,
};

export function displayMap(map, colorsMap = DEFAULT_COLORS_MAP) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    let line = '';
    for (let x = 0; x < map[0].length; x += 1) {
      const char = map[y][x];
      line += ansiColor(char, colorsMap[char]);
    }
    console.log(line);
  }

  console.log();
}

export const displayMapFactory =
  (colorsMap = DEFAULT_COLORS_MAP) =>
  (map) =>
    displayMap(map, colorsMap);

export const displayMapFromPoints = (points, charsMap) => {
  let [xMin, yMin] = [0, 0];
  let [xMax, yMax] = [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY];

  for (const [x, y] of points) {
    xMin = Math.min(x, xMin);
    yMin = Math.min(y, yMin);
    xMax = Math.max(x, xMax);
    yMax = Math.max(y, yMax);
  }

  const pointsMap = new Set(points.map((p) => String(p)));

  console.log();

  for (let y = yMin; y <= yMax + 1; y += 1) {
    let line = '';

    for (let x = xMin; x <= xMax + 1; x += 1) {
      const posKey = String([x, y]);

      if (charsMap.pos?.[posKey]) {
        line += ansiColor(
          charsMap.pos[posKey].char,
          charsMap.pos[posKey].color
        );
        continue;
      }

      if (pointsMap.has(posKey)) {
        line += ansiColor(charsMap.tile.char, charsMap.tile.color);
        continue;
      }

      line += ansiColor(charsMap.empty.char, charsMap.empty.color);
    }

    console.log(line);
  }

  console.log();
};

export const displayMapFromPointsFactory = (charsMap) => (points) =>
  displayMapFromPoints(points, charsMap);
