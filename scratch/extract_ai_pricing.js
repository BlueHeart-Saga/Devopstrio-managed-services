const fs = require('fs');

const html = fs.readFileSync('c:/Users/mani/Downloads/Devopstrio-Pricing-Guide-2026.html', 'utf8');

// Find all sections in Part 2 (from line containing "Part 2" onwards)
const part2Index = html.indexOf('Part 2 · ai.devopstrio.co.uk');
const part2Html = html.slice(part2Index);

const cardRegex = /<div class="card(?:\s+pop)?"><h4>([^<]+)(?:<span class=badge>([^<]+)<\/span>)?<\/h4><p class="desc">([^<]+)<\/p>(?:<div class="from">([^<]+)<\/div>)?<div class="price">([^<]+)(?:<small>([^<]*)<\/small>)?<\/div>(?:<div class="min">([^<]+)<\/div>)?[\s\S]*?<ul>([\s\S]*?)<\/ul>/g;

let match;
const aiCards = [];
while ((match = cardRegex.exec(part2Html)) !== null) {
  const features = [...match[8].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  aiCards.push({
    title: match[1].trim(),
    badge: match[2] ? match[2].trim() : undefined,
    desc: match[3].trim(),
    from: match[4] ? match[4].trim() : undefined,
    price: match[5].trim(),
    small: match[6] ? match[6].trim() : undefined,
    min: match[7] ? match[7].trim() : undefined,
    features: features
  });
}

console.log('Total AI Cards extracted:', aiCards.length);
console.log(JSON.stringify(aiCards, null, 2));
