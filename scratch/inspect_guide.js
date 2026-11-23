const fs = require('fs');

const html = fs.readFileSync('c:/Users/mani/Downloads/Devopstrio-Pricing-Guide-2026.html', 'utf8');

const regex = /<section class="svc"[^>]*id="([^"]+)">[\s\S]*?<div class="k">([^<]+)<\/div>[\s\S]*?<h3>([^<]+)<\/h3>/g;
let match;
const sections = [];

while ((match = regex.exec(html)) !== null) {
  sections.push({
    id: match[1],
    tag: match[2].trim(),
    title: match[3].trim()
  });
}

console.log(JSON.stringify(sections, null, 2));
