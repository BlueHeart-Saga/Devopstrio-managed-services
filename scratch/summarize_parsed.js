const fs = require('fs');
const sections = JSON.parse(fs.readFileSync('scratch/parsed_all_sections.json', 'utf8'));

console.log('=== SUMMARY OF PARSED SECTIONS ===');
sections.forEach(s => {
  console.log(`[${s.id}] ${s.tag} - "${s.title}" -> ${s.cards.length} cards, ${s.tables.length} tables`);
  if (s.cards.length > 0) {
    console.log('   Cards:', s.cards.map(c => `${c.name} (${c.price})`).join(' | '));
  }
});
