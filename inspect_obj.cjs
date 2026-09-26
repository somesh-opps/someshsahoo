const fs = require('fs');
const content = fs.readFileSync('public/models/cardboard-box/Cardboard box.obj', 'utf8');
const lines = content.split('\n');
const objects = lines.filter(l => l.startsWith('o ') || l.startsWith('g '));
console.log(objects);
