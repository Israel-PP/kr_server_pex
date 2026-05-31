"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Treino extends Model {
    static associate(models) {
      this.belongsTo(models.Usuario, { foreignKey: "aluno_id", as: "aluno" });
      this.belongsTo(models.Usuario, {
        foreignKey: "professor_id",
        as: "professor",
      });
      this.belongsTo(models.Exercicio, {
        foreignKey: "exercicio_id",
        as: "exercicio",
      });
    }
  }
  Treino.init(
    {
      aluno_id: DataTypes.INTEGER,
      professor_id: DataTypes.INTEGER,
      exercicio_id: DataTypes.INTEGER,
      series: DataTypes.INTEGER,
      repeticoes: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Treino",
      tableName: "treinos",
    },
  );
  return Treino;
};
