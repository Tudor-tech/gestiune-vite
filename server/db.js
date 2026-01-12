const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('gestiune_persoane', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3307,
    logging: false
});

module.exports = sequelize;