import fetch from 'node-fetch';
import { load } from 'cheerio';
import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

const FETCH_OPTIONS = {
  headers: {
    'user-agent': 'mawrkus/1.0',
    'x-whomai': 'just an automated bot created by @crossrecursion',
    'x-purpose':
      "fetching the puzzles description of the day to generate a nice README file for my creator's repo in GitHub",
    'x-thanks': 'thank you for building Advent of Code, I owe you my life!',
    'cookie': process.env.ADVENT_COOKIE,
  },
};

const YEAR = new Date().getFullYear();

function buildDayUrl(pathSuffix) {
  const dayUrl = new URL(
    `/${YEAR}/day/${pathSuffix}`,
    'https://adventofcode.com'
  );
  return dayUrl.toString();
}

export async function fetchPuzzle(dayNumber, partNumber) {
  if (partNumber === 2) {
    if (!process.env.ADVENT_COOKIE) {
      throw new Error("Don't forget the cookies! ;)");
    }
  }

  const rawHtml = await fetch(buildDayUrl(dayNumber), FETCH_OPTIONS).then(
    (response) => response.text()
  );

  const $ = load(rawHtml.trim());

  const html = $('main article.day-desc')
    .eq(partNumber - 1)
    .html()
    .trim()
    .replace(/<\/p>/g, '\n')
    .replace(/<ul>[^<]*/g, '')
    .replace(/<li>/g, '- ')
    .replace(/<code><em>/g, '**`')
    .replace(/<\/em><\/code>/g, '`**')
    .replace(/<pre><code>/g, '```text\n')
    .replace(/<\/code>.*<\/pre>/g, '```\n')
    .replace(/(<code>|<\/code>)/g, '`')
    .replace(/(<em[^>]*>|<\/em>)/g, '**');

  const text = load(html).text().trim();

  if (partNumber === 1) {
    const [title, puzzleName] = text.match(/--- Day.+: (.+) ---/);

    return {
      year: YEAR,
      dayNumber,
      partNumber,
      puzzleName,
      firstPuzzleText: text.replace(title, ''),
      input: await fetchPuzzleInput(dayNumber),
    };
  }

  return {
    dayNumber,
    partNumber,
    secondPuzzleText: text.replace('--- Part Two ---', ''),
  };
}

export async function fetchPuzzleInput(dayNumber) {
  return fetch(buildDayUrl(`${dayNumber}/input`), FETCH_OPTIONS)
    .then(async (response) => {
      const text = await response.text();
      if (response.status !== 200) {
        throw `HTTP ${response.status} (${response.statusText}) - ${text}`;
      }
      return text;
    })
    .then((text) => text.trim())
    .catch((error) => {
      console.error('Warning: error while loading puzzle input!');
      console.error(error);
      return '';
    });
}
