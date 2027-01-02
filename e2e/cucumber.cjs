const { mkdirSync } = require('node:fs');

function profile(device) {
  mkdirSync('reports', { recursive: true });
  return {
    paths: ['features/*.feature'],
    require: ['dist/hooks/*.js', 'dist/steps/*.js'],
    worldParameters: { device },
    format: ['progress', 'html:reports/' + device + '.html'],
  };
}

module.exports = { check: { ...profile('desktop'), format: ['progress'] }, desktop: profile('desktop'), android: profile('android') };
