const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === '.vscode') continue;
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (/\.(jsx?|tsx?|json|html|env|md)$/i.test(file)) {
      results.push(full);
    }
  }
  return results;
}

const files = walk('.');

let trulyUnsafeLinks = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  // Match full <a ...> tags across multiple lines
  const aTagRegex = /<a\b[^>]*>/gis;
  let match;
  while ((match = aTagRegex.exec(content)) !== null) {
    const tag = match[0];
    if (/target\s*=\s*['"]_blank['"]/i.test(tag)) {
      if (!/rel\s*=\s*['"][^'"]*noopener[^'"]*['"]/i.test(tag)) {
        trulyUnsafeLinks.push({ file, tag: tag.replace(/\s+/g, ' ') });
      }
    }
  }
}

console.log('Truly Insecure Target Blank Links (missing rel="noopener"):');
if (trulyUnsafeLinks.length === 0) {
  console.log('NONE! All target="_blank" links include rel="noopener noreferrer"!');
} else {
  trulyUnsafeLinks.forEach(u => console.log(`- ${u.file}: ${u.tag}`));
}
