const fs = require('fs');
const path = require('path');

try {
    const src = path.join(__dirname, 'logo.png.png');
    const dest = path.join(__dirname, 'public', 'logo.png');
    fs.copyFileSync(src, dest);
    console.log('Successfully copied logo');
} catch (err) {
    console.error('Failed to copy logo:', err);
}
