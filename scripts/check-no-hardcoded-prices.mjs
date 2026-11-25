import fs from 'node:fs';
import path from 'node:path';

const TARGETS = [
  path.join(process.cwd(), 'src/components/pricing'),
  path.join(process.cwd(), 'src/app/pricing/page.tsx'),
];

let hasErrors = false;
const PRICE_REGEX = /£\d/;

function scanFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (PRICE_REGEX.test(line)) {
      console.error(`[CI Price Check Violation] ${path.relative(process.cwd(), filePath)}:${idx + 1}`);
      console.error(`  > ${line.trim()}`);
      hasErrors = true;
    }
  });
}

function scanDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Exclude nested sub-routes like it-support-london-pricing
      if (entry.name !== 'it-support-london-pricing') {
        scanDirectory(fullPath);
      }
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts'))) {
      scanFile(fullPath);
    }
  }
}

for (const target of TARGETS) {
  if (fs.existsSync(target)) {
    if (fs.statSync(target).isDirectory()) {
      scanDirectory(target);
    } else {
      scanFile(target);
    }
  }
}

if (hasErrors) {
  console.error('\nFAILURE: Hardcoded price ("£" followed by a digit) detected in pricing components or pages.');
  process.exit(1);
} else {
  console.log('SUCCESS: No hardcoded prices found in components/pricing or app/pricing.');
}
