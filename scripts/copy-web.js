// Cross-platform replacement for the old PowerShell `web:copy` step.
// Empties ./www and copies the built Angular app into it. Runs the same on
// macOS and Windows (Node only), so `npm run web:sync` works on both.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const src = path.resolve(root, '..', 'prohub-ui', 'dist', 'prohub-ui', 'browser');
const dest = path.resolve(root, 'www');

if (!fs.existsSync(src)) {
  console.error(`Build output not found: ${src}\nRun "npm run web:build" first.`);
  process.exit(1);
}

// Ensure www exists, then clear its contents (keep the folder itself).
fs.mkdirSync(dest, { recursive: true });
for (const entry of fs.readdirSync(dest)) {
  fs.rmSync(path.join(dest, entry), { recursive: true, force: true });
}

// Copy the build output into www/.
for (const entry of fs.readdirSync(src)) {
  fs.cpSync(path.join(src, entry), path.join(dest, entry), { recursive: true });
}

console.log(`Copied ${src} -> ${dest}`);
