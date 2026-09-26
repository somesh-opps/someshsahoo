const fs = require('fs');
const { OBJLoader } = require('three/examples/jsm/loaders/OBJLoader.js');
const { Box3, Vector3 } = require('three');

// Mock browser globals for three.js loaders
global.window = {};
global.document = { createElement: () => ({ setAttribute: () => {} }) };

const content = fs.readFileSync('public/models/cardboard-box/Cardboard box.obj', 'utf8');
const loader = new OBJLoader();
const obj = loader.parse(content);
const box = new Box3().setFromObject(obj);
const size = new Vector3();
box.getSize(size);
const center = new Vector3();
box.getCenter(center);
console.log('Size:', size);
console.log('Center:', center);
