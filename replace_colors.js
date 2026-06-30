const fs = require('fs');
const path = require('path');

const directories = [
  path.join(__dirname, 'components'),
  path.join(__dirname, 'lib'),
  path.join(__dirname, 'app')
];

const replacements = [
  { search: /#F59E0B/gi, replace: '#7E22CE' },
  { search: /#FBBF24/gi, replace: '#A855F7' },
  { search: /rgba\(245,\s*158,\s*11/g, replace: 'rgba(126, 34, 206' },
  { search: /rgba\(245,158,11/g, replace: 'rgba(126,34,206' }
];

function replaceInFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  let newContent = content;

  replacements.forEach(({ search, replace }) => {
    newContent = newContent.replace(search, replace);
  });

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Updated ${filePath}`);
  }
}

function processDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      replaceInFile(fullPath);
    }
  });
}

directories.forEach(dir => processDirectory(dir));
console.log('Done!');
