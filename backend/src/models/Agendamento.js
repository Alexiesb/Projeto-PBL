const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Laboratorio = require('./Laboratorio');
const Aluno = require('./Aluno');

const Agendamento = sequelize.define('Agendamento', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  data_criacao: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  inicio: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  fim: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  motivo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'agendamentos',
  timestamps: false,
});

Agendamento.belongsTo(Laboratorio, { foreignKey: 'laboratorio_id' });
Agendamento.belongsTo(Aluno, { foreignKey: 'aluno_id' });
Laboratorio.hasMany(Agendamento, { foreignKey: 'laboratorio_id' });
Aluno.hasMany(Agendamento, { foreignKey: 'aluno_id' });

module.exports = Agendamento;
