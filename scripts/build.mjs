import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const source = new URL('../src/', import.meta.url);
const output = new URL('../dist/', import.meta.url);

const readText = (path) => readFile(new URL(path, source), 'utf8');

async function embed(path, mime) {
  const file = await readFile(new URL(path, source));
  return `data:${mime};base64,${file.toString('base64')}`;
}

const [template, campaignText, fontStyles, brandStyles] = await Promise.all([
  readText('index.html'),
  readText('campaign.json'),
  readText('fonts.css'),
  readText('brand.css'),
]);
const campaign = JSON.parse(campaignText);

campaign.assets = Object.fromEntries(
  await Promise.all(Object.entries(campaign.assets).map(async ([key, asset]) => [
    key,
    await embed(asset.path, asset.mime),
  ])),
);
campaign.fonts = fontStyles;
for (const [placeholder, path] of fontStyles.matchAll(/\{\{font:([^}]+)\}\}/g)) {
  campaign.fonts = campaign.fonts.replace(placeholder, await embed(path, 'font/woff2'));
}
campaign.brand = brandStyles;

// The browser reads the model from a non-executable JSON script element.
const model = JSON.stringify(campaign).replaceAll('<', '\\u003c');
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? '';
const imageUrl = /^[a-z\d.-]+$/i.test(productionHost)
  ? `https://${productionHost}/preview.jpg`
  : '/preview.jpg';
const html = template
  .replace('{{RESTORE_CAMPAIGN_JSON}}', () => model)
  .replace('{{RESTORE_PREVIEW_META}}', `<meta property="og:image" content="${imageUrl}">`);

await mkdir(output, { recursive: true });
await writeFile(new URL('index.html', output), html);
await copyFile(new URL('../docs/editor-restore.jpg', import.meta.url), new URL('preview.jpg', output));
