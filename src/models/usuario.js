'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Usuario extends Model {

    static associate(models) {

      this.hasMany(models.Treino, { foreignKey: 'professor_id', as: 'treinosPassados' });
  
      this.hasMany(models.Treino, { foreignKey: 'aluno_id', as: 'fichaDeTreino' });
    }
  }
  Usuario.init({
    nome: DataTypes.STRING,
    email: DataTypes.STRING,
    senha: DataTypes.STRING,
    funcao: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Usuario',
    tableName: 'usuarios',
  });
  return Usuario;
};