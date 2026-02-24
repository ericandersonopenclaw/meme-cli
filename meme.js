#!/usr/bin/env node

// meme - Get random memes
// Usage: meme

const https = require('https');

function fetchMeme() {
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.imgflip.com',
      path: '/get_memes',
      method: 'GET'
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { 
          const json = JSON.parse(data);
          if (json.success && json.data.memes) {
            const memes = json.data.memes;
            const random = memes[Math.floor(Math.random() * memes.length)];
            resolve(random);
          } else {
            reject(new Error('API error'));
          }
        } catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.end();
  });
}

async function main() {
  try {
    const meme = await fetchMeme();
    console.log('\n😂 Random Meme\n');
    console.log(`  ${meme.name}`);
    console.log(`\n  ${meme.url}\n`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

main();