const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Laboratorio = sequelize.define('Laboratorio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  capacidade: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  localizacao: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'laboratorios',
  timestamps: false,
});

module.exports = Laboratorio;
