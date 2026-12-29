const { Sequelize } = require('sequelize');
const configs = require('../config/config');

const env = process.env.NODE_ENV || 'development';
const { use_env_variable: variable, ...options } = configs[env];

const sequelize = new Sequelize(process.env[variable], options);

module.exports = sequelize;
