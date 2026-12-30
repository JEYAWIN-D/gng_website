import fs from 'node:fs';
import path from 'node:path';

const regPath = path.resolve('src/data/imageRegistry.ts');
const prodDataPath = path.resolve('src/data/productsData.ts');
const prodRegPath = path.resolve('src/data/productRegistry.ts');
const publicDir = path.resolve('public');

const content = fs.readFileSync(regPath, 'utf8');
const allMatches = [...content.matchAll(/\/assets\/images\/[a-zA-Z0-9_\-/]+\.jpg/g)].map(
  (m) => m[0]
);
const uniquePaths = [...new Set(allMatches)];

const missing = [];
for (const rel of uniquePaths) {
  const full = path.join(publicDir, rel.replace(/^\//, ''));
  if (!fs.existsSync(full)) missing.push(rel);
}

const prodData = fs.readFileSync(prodDataPath, 'utf8');
const productCount = (prodData.match(/slug: '/g) || []).length - 4; // subtract 4 category slugs
const hasProdRegistry = fs.existsSync(prodRegPath);

console.log('=== GNG CARTONS V2.1 REGISTRY AUDIT ===');
console.log(`Product registry file present: ${hasProdRegistry ? 'YES' : 'NO'}`);
console.log(`Catalogued products (approx): ${productCount}`);
console.log(`Total image slots mapped: ${allMatches.length}`);
console.log(`Unique verified image files: ${uniquePaths.length}`);
console.log(`Missing image files: ${missing.length}`);

if (missing.length > 0 || !hasProdRegistry) {
  if (missing.length > 0) console.error('MISSING FILES:', missing);
  process.exit(1);
}

console.log('STATUS: PASS — All registry files and assets verified.');
