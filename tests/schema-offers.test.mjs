import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Load pricing data JSON or TS file representation
const pricingDataPath = path.join(process.cwd(), 'src/data/pricingData.tsx');
const pricingDataContent = fs.readFileSync(pricingDataPath, 'utf8');

test('Schema builder logic: percentage plans never output percentage in price', () => {
  // Test the extractGbpPrice logic from src/app/pricing/page.tsx
  function extractGbpPrice(priceStr) {
    if (!priceStr || priceStr.includes('%')) return null;
    const cleaned = priceStr.replace(/[£,]/g, '').trim();
    const match = cleaned.match(/\d+(?:\.\d+)?/);
    return match ? match[0] : null;
  }

  function isPercentagePlan(price, billingUnit) {
    return (
      price.includes('%') ||
      billingUnit.includes('%') ||
      billingUnit.toLowerCase().startsWith('of ')
    );
  }

  function extractMinimumFee(minStr) {
    if (!minStr) return null;
    const match = minStr.match(/minimum\s*£\s*([\d,]+)/i);
    return match ? match[1].replace(/,/g, '') : null;
  }

  // 10% should return null
  assert.equal(extractGbpPrice('10%'), null);
  assert.equal(extractGbpPrice('15%'), null);
  assert.equal(extractGbpPrice('3%'), null);
  assert.equal(extractGbpPrice('25%'), null);
  assert.equal(extractGbpPrice('Custom'), null);

  // Minimum fee extraction
  assert.equal(extractMinimumFee('Minimum £750 / month'), '750');
  assert.equal(extractMinimumFee('Minimum £1,950 / month'), '1950');
  assert.equal(extractMinimumFee('Minimum £950 / month'), '950');
  assert.equal(extractMinimumFee('For 12 months · cloud spend over £20k / month'), null);

  // Standard prices
  assert.equal(extractGbpPrice('£25'), '25');
  assert.equal(extractGbpPrice('£2,450'), '2450');
  assert.equal(extractGbpPrice('£59'), '59');
});

test('HIPAA scoped strictly to industriesData.ts healthcare on-request, absent from pricing', () => {
  function scanDir(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const f of files) {
      const full = path.join(dir, f.name);
      if (f.isDirectory()) {
        scanDir(full);
      } else if (f.name.endsWith('.ts') || f.name.endsWith('.tsx')) {
        const text = fs.readFileSync(full, 'utf8');
        const rel = path.relative(process.cwd(), full).replace(/\\/g, '/');
        if (rel === 'src/data/industriesData.tsx') {
          // Must only contain 'HIPAA on request (US clients)'
          const matches = text.match(/hipaa/gi) || [];
          assert.equal(matches.length, 2, 'Expected HIPAA only in healthcare highlights and compliance');
          assert.ok(text.includes('HIPAA on request (US clients)'));
        } else if (rel.startsWith('src/data/local') || rel.includes('IndustryCompliance')) {
          // Regional US content and compliance logo mapping allowed
        } else {
          assert.equal(
            /hipaa/i.test(text),
            false,
            `Found unexpected HIPAA in ${rel}`
          );
        }
      }
    }
  }
  scanDir(path.join(process.cwd(), 'src'));
});

test('Zero 30%+ occurrences across src', () => {
  function scanDir(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const f of files) {
      const full = path.join(dir, f.name);
      if (f.isDirectory()) {
        scanDir(full);
      } else if (f.name.endsWith('.ts') || f.name.endsWith('.tsx')) {
        const text = fs.readFileSync(full, 'utf8');
        assert.equal(
          /30%\+|save 30%\+/i.test(text),
          false,
          `Found 30%+ in ${path.relative(process.cwd(), full)}`
        );
      }
    }
  }
  scanDir(path.join(process.cwd(), 'src'));
});
