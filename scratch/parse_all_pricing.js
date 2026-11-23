const fs = require('fs');

const html = fs.readFileSync('c:/Users/mani/Downloads/Devopstrio-Pricing-Guide-2026.html', 'utf8');

// Function to parse a section
function parseSections(htmlContent) {
  const sectionRegex = /<section class="svc"[^>]*id="([^"]+)">([\s\S]*?)<\/section>/g;
  let sMatch;
  const sections = [];

  while ((sMatch = sectionRegex.exec(htmlContent)) !== null) {
    const id = sMatch[1];
    const body = sMatch[2];

    const tagMatch = body.match(/<div class="k">([^<]+)<\/div>/);
    const titleMatch = body.match(/<h3>([^<]+)<\/h3>/);
    const introMatch = body.match(/<p class="intro">([\s\S]*?)<\/p>/);

    // Cards
    const cardRegex = /<div class="card(?:\s+pop)?">([\s\S]*?)<\/div>\s*(?=<div class="card|<table|<\/div>|<p class="note"|$)/g;
    let cMatch;
    const cards = [];
    while ((cMatch = cardRegex.exec(body)) !== null) {
      const cBody = cMatch[1];
      const nameMatch = cBody.match(/<h4>([^<]+)(?:<span class=badge>([^<]+)<\/span>)?<\/h4>/);
      const descMatch = cBody.match(/<p class="desc">([\s\S]*?)<\/p>/);
      const fromMatch = cBody.match(/<div class="from">([^<]+)<\/div>/);
      const priceMatch = cBody.match(/<div class="price">([^<]+)(?:<small>([^<]*)<\/small>)?<\/div>/);
      const minMatch = cBody.match(/<div class="min">([^<]+)<\/div>/);
      
      const features = [...cBody.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
      const leadMatch = cBody.match(/<li class="lead">([\s\S]*?)<\/li>/);

      if (nameMatch) {
        cards.push({
          name: nameMatch[1].trim(),
          badge: nameMatch[2] ? nameMatch[2].trim() : undefined,
          isPopular: cMatch[0].includes('pop'),
          desc: descMatch ? descMatch[1].trim() : '',
          from: fromMatch ? fromMatch[1].trim() : undefined,
          price: priceMatch ? priceMatch[1].trim() : '',
          billingUnit: priceMatch && priceMatch[2] ? priceMatch[2].trim() : '',
          min: minMatch ? minMatch[1].trim() : undefined,
          leadFeature: leadMatch ? leadMatch[1].replace(/<[^>]+>/g, '').trim() : undefined,
          features: features.filter(f => !leadMatch || f !== leadMatch[1].replace(/<[^>]+>/g, '').trim())
        });
      }
    }

    // Tables
    const tables = [];
    const tableRegex = /<table>([\s\S]*?)<\/table>/g;
    let tMatch;
    while ((tMatch = tableRegex.exec(body)) !== null) {
      const tBody = tMatch[1];
      const rows = [...tBody.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(tr => {
        return [...tr[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map(td => td[1].replace(/<[^>]+>/g, '').trim());
      });
      tables.push(rows);
    }

    // Notes
    const noteMatch = body.match(/<p class="note">([\s\S]*?)<\/p>/);

    sections.push({
      id,
      tag: tagMatch ? tagMatch[1].trim() : '',
      title: titleMatch ? titleMatch[1].trim() : '',
      intro: introMatch ? introMatch[1].trim() : '',
      cards,
      tables,
      note: noteMatch ? noteMatch[1].replace(/<[^>]+>/g, '').trim() : ''
    });
  }

  return sections;
}

const allSections = parseSections(html);
console.log('Total sections parsed:', allSections.length);
fs.writeFileSync('scratch/parsed_all_sections.json', JSON.stringify(allSections, null, 2), 'utf8');
console.log('Saved to scratch/parsed_all_sections.json');
