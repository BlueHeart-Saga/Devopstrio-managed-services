import fs from 'node:fs';
import path from 'node:path';

const htmlPath = path.join(process.cwd(), '.next/server/app/pricing.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
let match;
const allGraphs = [];

while ((match = regex.exec(html)) !== null) {
  try {
    const data = JSON.parse(match[1]);
    if (data['@graph']) {
      allGraphs.push(...data['@graph']);
    } else {
      allGraphs.push(data);
    }
  } catch (err) {
    console.error('Failed to parse a JSON-LD block:', err);
  }
}

console.log('Total Graph Nodes across all JSON-LD blocks:', allGraphs.length);

let violationCount = 0;
let totalOffersCount = 0;

for (const node of allGraphs) {
  if (node['@type'] === 'Service') {
    const offersNode = node.offers;
    const offers = offersNode ? (offersNode.offers || (Array.isArray(offersNode) ? offersNode : [offersNode])) : [];
    for (const offer of offers) {
      totalOffersCount++;
      if (offer.price !== undefined) {
        if (String(offer.price).includes('%') || isNaN(Number(offer.price))) {
          console.error('VIOLATION: Non-numeric / percentage in offer.price:', offer);
          violationCount++;
        }
      }
      if (offer.priceSpecification && offer.priceSpecification.price !== undefined) {
        if (String(offer.priceSpecification.price).includes('%') || isNaN(Number(offer.priceSpecification.price))) {
          console.error('VIOLATION: Non-numeric / percentage in priceSpecification.price:', offer);
          violationCount++;
        }
      }
    }
  }
}

console.log(`Audited ${totalOffersCount} offers across ${allGraphs.length} graph nodes.`);

// Print sample nodes for Managed Cloud and FinOps
const cloudNode = allGraphs.find(n => n['@id'] && n['@id'].includes('msp-cloud'));
const finopsNode = allGraphs.find(n => n['@id'] && n['@id'].includes('msp-finops'));
console.log('\n--- Managed Cloud Schema ---');
console.log(JSON.stringify(cloudNode, null, 2));
console.log('\n--- FinOps Schema ---');
console.log(JSON.stringify(finopsNode, null, 2));

if (violationCount > 0) {
  console.error(`\nFAILED: Found ${violationCount} percentage violations in price!`);
  process.exit(1);
} else {
  console.log('\nSUCCESS: All offers are clean. No Offer has a percentage value in price.');
}
