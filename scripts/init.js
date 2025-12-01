import fs from 'fs';
import path from 'path';
import childProcess from 'child_process';

const variables = {
  year: new Date().getFullYear(),
};

function createMainFiles() {
  ['package.json', 'README.md'].forEach((fileName) => {
    fs.cpSync(
      path.join(process.cwd(), 'templates', fileName),
      path.join(process.cwd(), fileName)
    );

    const filePath = path.join(process.cwd(), fileName);

    const rawContent = fs.readFileSync(filePath, { encoding: 'utf-8' });
    const content = Object.entries(variables).reduce(
      (acc, [key, value]) => acc.replaceAll(`{${key}}`, value),
      rawContent
    );

    fs.writeFileSync(filePath, content, { encoding: 'utf-8' });
  });
}

function execInitCommands() {
  childProcess.execSync('npm i cheerio dotenv node-fetch');
  childProcess.execSync('git init');
  childProcess.execSync(
    `git remote add origin https://github.com/mawrkus/advent-of-code-${variables.year}.git`
  );
  childProcess.execSync('git add .');
}

createMainFiles();
execInitCommands();

console.log('Project initialized! :D\n');
