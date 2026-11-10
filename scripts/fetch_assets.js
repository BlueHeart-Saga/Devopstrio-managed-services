const fs = require('fs');
const path = require('path');

async function downloadAssets() {
  const dir = path.join(__dirname, '..', 'public', 'logo');
  fs.mkdirSync(dir, { recursive: true });

  const downloads = [
    {
      url: 'https://devopstrio.co.uk/webp/assets/logo/logo.webp',
      dest: path.join(__dirname, '..', 'public', 'logo', 'logo.webp')
    },
    {
      url: 'https://devopstrio.co.uk/webp/assets/logo/registered-trademark-white.png',
      dest: path.join(__dirname, '..', 'public', 'logo', 'registered-trademark-white.png')
    },
    {
      url: 'https://devopstrio.co.uk/apple-touch-icon.png',
      dest: path.join(__dirname, '..', 'public', 'apple-touch-icon.png')
    },
    {
      url: 'https://devopstrio.co.uk/favicon.ico',
      dest: path.join(__dirname, '..', 'public', 'favicon.ico')
    }
  ];

  for (const item of downloads) {
    try {
      console.log(`Downloading ${item.url}...`);
      const res = await fetch(item.url);
      if (res.ok) {
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(item.dest, Buffer.from(buffer));
        console.log(`Saved ${item.dest} (${buffer.byteLength} bytes)`);
      } else {
        console.error(`Failed ${item.url}: ${res.status}`);
      }
    } catch(err) {
      console.error(`Error downloading ${item.url}:`, err);
    }
  }
}

downloadAssets();
