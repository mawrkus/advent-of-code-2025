import path from 'path';

export async function loadInput(dayFolder, exportName = 'default') {
  const [, , useDataFrom] = process.argv;
  const inputFile = useDataFrom ? `${useDataFrom}.js` : 'sample.js';

  console.log(
    'Loading %s...',
    useDataFrom === 'input' ? 'puzzle input' : 'sample data'
  );

  const moduleExports = await import(path.join(dayFolder, inputFile));
  return moduleExports[exportName];
}
