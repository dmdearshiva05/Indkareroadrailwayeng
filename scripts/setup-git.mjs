import fs from 'fs';
import https from 'https';
import { execSync } from 'child_process';
import path from 'path';

const url = 'https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.1/MinGit-2.56.1-64-bit.zip';
const dest = 'mingit.zip';
console.log('Downloading MinGit from', url);

function download(u, cb) {
  https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      return download(res.headers.location, cb);
    }
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close(cb);
    });
  }).on('error', (err) => {
    console.error('Download error:', err);
  });
}

download(url, () => {
  console.log('Downloaded mingit.zip. Extracting to .tools/mingit...');
  const toolsDir = path.resolve('.tools', 'mingit');
  if (!fs.existsSync(toolsDir)) {
    fs.mkdirSync(toolsDir, { recursive: true });
  }
  execSync(`powershell -Command "Expand-Archive -Path mingit.zip -DestinationPath .tools/mingit -Force"`);
  if (fs.existsSync(dest)) fs.unlinkSync(dest);
  console.log('MinGit extracted successfully!');
});
