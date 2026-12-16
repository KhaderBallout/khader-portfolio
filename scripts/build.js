// Zero-dependency build: copies the public site files into dist/ with minified CSS.
// Usage: node scripts/build.js   (deploy the dist/ folder)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

const files = [
  'index.html', 'favicon.svg', 'og-image.png', 'robots.txt',
  'Khader_Ballout_CV.pdf', 'sitemap.xml', 'css/style.css', 'js/main.js',
];

fs.rmSync(dist, { recursive: true, force: true });

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

let before = 0;
let after = 0;
for (const f of files) {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) continue;
  const out = path.join(dist, f);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (f.endsWith('.css')) {
    const raw = fs.readFileSync(src, 'utf8');
    const min = minifyCss(raw);
    fs.writeFileSync(out, min);
    before += Buffer.byteLength(raw);
    after += Buffer.byteLength(min);
  } else {
    fs.copyFileSync(src, out);
  }
}
console.log(`dist/ ready. CSS ${before} -> ${after} bytes.`);
