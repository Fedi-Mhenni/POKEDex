const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '../../../.env'),
  quiet: true,
});

const config = {
  use_env_variable: 'DATABASE_URL',
  dialect: 'postgres',
};

module.exports = {
  development: config,
  test: config,
  production: config,
};
