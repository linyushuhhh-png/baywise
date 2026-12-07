import { mkdir, readFile, writeFile } from 'node:fs/promises';

const [page, coverPage, worker, mascot, routeMascotPoses, coverImage, coverImageSmall] = await Promise.all([
  readFile('web/index.html', 'utf8'),
  readFile('web/cover.html', 'utf8'),
  readFile('worker/index.mjs', 'utf8'),
  readFile('web/assets/liu-kanshan.webp', 'base64'),
  readFile('web/assets/liu-kanshan-route-poses.webp', 'base64'),
  readFile('web/assets/baywise-cover.webp', 'base64'),
  readFile('web/assets/baywise-cover-small.webp', 'base64'),
]);
const strings = { page, coverPage, mascot, routeMascotPoses, coverImage, coverImageSmall };
const declarations = Object.entries(strings).map(([name, value]) => `const ${name} = ${JSON.stringify(value)};`);

await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', `${declarations.join('\n')}\n${worker}`);
