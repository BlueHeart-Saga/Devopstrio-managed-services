import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rawData = JSON.parse(fs.readFileSync(new URL('../src/lib/msp-pricing.json', import.meta.url), 'utf8'));

// Replicate quote or import
function quote(pricing, params) {
  const S = pricing.seatCalculator;
  let p;

  if (params.planIndex !== undefined && params.planIndex >= 0 && params.planIndex < S.plans.length) {
    p = S.plans[params.planIndex];
  } else if (params.planName) {
    p = S.plans.find(
      (x) =>
        x.plan.toLowerCase() === params.planName?.toLowerCase() &&
        (!params.practiceName || x.practice.toLowerCase() === params.practiceName?.toLowerCase())
    );
  }

  if (!p) {
    p = S.plans[1] || S.plans[0];
  }

  const u = Math.max(1, Math.round(params.users || 1));
  const band = S.bands.find((b) => u >= b.min && (b.max === null || u <= b.max)) || S.bands[S.bands.length - 1];

  if (band.discount === null || u >= 500) {
    return {
      custom: true,
      bandLabel: band.label,
      discountPercent: 0,
      unitPrice: 0,
      listPrice: p.listPrice,
      billableUsers: u,
      monthlyTotal: 0,
      yearlyTotal: 0,
      yearlySavings: 0,
      floorApplied: false,
    };
  }

  const isWp = p.practice === "Workplace IT";
  const discount = band.discount;
  let unitP = p.listPrice * (1 - discount);

  if (params.term === 36) {
    unitP *= 0.95;
  } else if (params.term === 1) {
    unitP *= 1.12;
  }
  unitP = Math.round(unitP * 100) / 100;

  const billable = isWp ? Math.max(u, S.minimumUsers) : u;
  let total = billable * unitP;
  const floor = isWp && total < S.minimumMonthly;
  if (floor) {
    total = S.minimumMonthly;
  }

  const listTotal = billable * p.listPrice * (params.term === 1 ? 1.12 : 1);
  const baselineTotal = isWp ? Math.max(listTotal, S.minimumMonthly) : listTotal;
  const save = Math.max(0, baselineTotal - total) * 12;

  return {
    custom: false,
    bandLabel: band.label,
    discountPercent: Math.round(discount * 100),
    unitPrice: unitP,
    listPrice: p.listPrice,
    billableUsers: billable,
    monthlyTotal: total,
    yearlyTotal: total * 12,
    yearlySavings: save,
    floorApplied: floor,
  };
}

const testUserCounts = [1, 4, 5, 24, 25, 149, 150, 499, 500];
const testTerms = [12, 36, 1];

test('Seat Calculator quote() coverage tests across user bands and terms', (t) => {
  for (const users of testUserCounts) {
    for (const term of testTerms) {
      const res = quote(rawData, { planName: 'Business', practiceName: 'Workplace IT', users, term });
      if (users >= 500) {
        assert.equal(res.custom, true, `Users ${users} should be custom enterprise`);
        assert.equal(res.monthlyTotal, 0);
      } else {
        assert.equal(res.custom, false, `Users ${users} should have calculated quote`);
        assert.ok(res.monthlyTotal > 0, `Monthly total should be > 0 for ${users} users`);
        assert.equal(res.yearlyTotal, res.monthlyTotal * 12);
        
        // Verify seat bands
        if (users <= 24) {
          assert.equal(res.discountPercent, 0, '1-24 users discount is 0%');
        } else if (users <= 149) {
          assert.equal(res.discountPercent, 8, '25-149 users discount is 8%');
        } else if (users <= 499) {
          assert.equal(res.discountPercent, 15, '150-499 users discount is 15%');
        }
      }
    }
  }
});

test('Workplace IT minimum: 5 users or £150 floor', () => {
  // 1 user on Essentials (£25/user). 5 billable users * £25 = £125 < £150 floor -> Total = £150
  const q1 = quote(rawData, { planName: 'Essentials', practiceName: 'Workplace IT', users: 1, term: 12 });
  assert.equal(q1.billableUsers, 5, 'Workplace minimum 5 users applied');
  assert.equal(q1.floorApplied, true, '£150 floor applied');
  assert.equal(q1.monthlyTotal, 150);

  // 4 users on Essentials (£25/user). 5 billable users * £25 = £125 < £150 floor -> Total = £150
  const q4 = quote(rawData, { planName: 'Essentials', practiceName: 'Workplace IT', users: 4, term: 12 });
  assert.equal(q4.billableUsers, 5);
  assert.equal(q4.floorApplied, true);
  assert.equal(q4.monthlyTotal, 150);

  // 5 users on Business (£35/user). 5 users * £35 = £175 > £150 floor -> Total = £175
  const q5 = quote(rawData, { planName: 'Business', practiceName: 'Workplace IT', users: 5, term: 12 });
  assert.equal(q5.billableUsers, 5);
  assert.equal(q5.floorApplied, false);
  assert.equal(q5.monthlyTotal, 175);
});

test('Non-workplace plans have no minimum user or monthly floor', () => {
  // 1 user on SaaS Backup (£3/user)
  const qBackup = quote(rawData, { planName: 'SaaS Backup', practiceName: 'Backup & DR', users: 1, term: 12 });
  assert.equal(qBackup.billableUsers, 1, 'Non-workplace plan billable users is exact');
  assert.equal(qBackup.floorApplied, false, 'No floor on non-workplace plan');
  assert.equal(qBackup.monthlyTotal, 3, '1 user * £3 = £3');

  // 1 user on Protect (£12/user)
  const qProtect = quote(rawData, { planName: 'Protect', practiceName: 'Cybersecurity & SOC', users: 1, term: 12 });
  assert.equal(qProtect.billableUsers, 1);
  assert.equal(qProtect.floorApplied, false);
  assert.equal(qProtect.monthlyTotal, 12);
});
