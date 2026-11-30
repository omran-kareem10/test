const minimist = require('minimist');
const args = minimist(['--env', 'prod', '--verbose']);
console.log(args);
