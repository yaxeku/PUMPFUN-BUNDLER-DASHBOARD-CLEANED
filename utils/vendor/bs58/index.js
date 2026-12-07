// Vendored bs58-compatible codec (loads the prebuilt dist)
const mod = require('./dist/bs58.min.cjs');
module.exports = mod.default || mod;
