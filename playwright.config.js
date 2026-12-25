export default {
  testDir:'tests', testMatch:'*.spec.js',
  use:{baseURL:'http://127.0.0.1:4173'},
  webServer:{command:'node scripts/serve.mjs',url:'http://127.0.0.1:4173'}
};
