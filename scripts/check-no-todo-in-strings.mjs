/**
 * CI check: fails the build if TODO(owner) appears inside a string literal
 * in any .ts / .tsx file under src/data or src/components/pricing.
 *
 * Code comments (lines starting with //) are allowed so developers can still
 * leave context notes in source; only string literals are flagged because those
 * are the values that reach the rendered page.
 *
 * Run via: node scripts/check-no-todo-in-strings.mjs
 * Or add to package.json scripts as "check:todos"
 */
import fs from 'node:fs';
import path from 'node:path';

const TARGETS = [
  path.join(process.cwd(), 'src/data'),
  path.join(process.cwd(), 'src/components/pricing'),
];

let hasErrors = false;

// Matches TODO(owner) inside a string literal (after a quote character)
// Excludes pure comment lines that start with optional whitespace then //
const TODO_IN_STRING = /TODO\(owner\)/;
const COMMENT_LINE = /^\s*(\/\/|\/\*|\*)/;

function scanFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    // Skip pure comment lines
    if (COMMENT_LINE.test(line)) return;
    if (TODO_IN_STRING.test(line)) {
      console.error(`[CI TODO Check Violation] ${path.relative(process.cwd(), filePath)}:${idx + 1}`);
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
      scanDirectory(fullPath);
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
  console.error('\nFAILURE: TODO(owner) found inside a string literal in data or pricing components.');
  console.error('These values reach the rendered page and are visible to customers.');
  console.error('Replace each TODO with its real value before deploying.');
  process.exit(1);
} else {
  console.log('SUCCESS: No TODO(owner) found in string literals in data or pricing components.');
}
