const fs = require('fs');

const html = fs.readFileSync('c:/Users/mani/Downloads/Devopstrio-Pricing-Guide-2026.html', 'utf8');
const part2Index = html.indexOf('Part 2 · ai.devopstrio.co.uk');
const part2Html = html.slice(part2Index);

const sectionRegex = /<section class="svc"[^>]*id="([^"]+)">[\s\S]*?<div class="k">([^<]+)<\/div>[\s\S]*?<h3>([^<]+)<\/h3>([\s\S]*?)<\/section>/g;

let match;
while ((match = sectionRegex.exec(part2Html)) !== null) {
  const secId = match[1];
  const secTag = match[2].trim();
  const secTitle = match[3].trim();
  const secBody = match[4];

  const cardMatches = [...secBody.matchAll(/<div class="card(?:\s+pop)?">([\s\S]*?)<\/div>/g)];
  console.log(`\n=== Section: ${secId} | ${secTag} | ${secTitle} (Cards: ${cardMatches.length}) ===`);
  
  // Also check if there are tables
  const tableMatches = [...secBody.matchAll(/<table[\s\S]*?<\/table>/g)];
  if (tableMatches.length > 0) {
    console.log(`  -> Contains ${tableMatches.length} table(s)`);
  }
}
