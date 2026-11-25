import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const pricingPath = path.join(process.cwd(), 'src/lib/msp-pricing.json');
const pricing = JSON.parse(fs.readFileSync(pricingPath, 'utf8'));

test('pricing-pack data consistency: exactly 46 plans and 102 add-ons', () => {
  let totalPlans = 0;
  let totalAddons = 0;

  for (const practice of pricing.practices) {
    totalPlans += practice.plans.length;
    totalAddons += practice.addons.length;
  }

  assert.equal(totalPlans, 46, `Expected exactly 46 plans, found ${totalPlans}`);
  assert.equal(totalAddons, 102, `Expected exactly 102 add-on rows, found ${totalAddons}`);
});

test('pricing-pack structure: all 15 practices present across 6 groups', () => {
  assert.equal(pricing.practices.length, 15, `Expected 15 practices, got ${pricing.practices.length}`);
  assert.equal(pricing.groups.length, 6, `Expected 6 groups, got ${pricing.groups.length}`);
  assert.equal(pricing.freeServices.length, 5, `Expected 5 free services, got ${pricing.freeServices.length}`);
});
