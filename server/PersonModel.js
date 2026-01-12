const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Person = sequelize.define('Person', {
    nume: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cnp: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    adresa: {
        type: DataTypes.STRING
    },
    serie: {
        type: DataTypes.STRING
    },
    numar: {
        type: DataTypes.STRING
    },
    pozaAct: {
        type: DataTypes.TEXT('long')
    }
});

module.exports = Person;