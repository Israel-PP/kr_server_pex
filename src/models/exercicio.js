"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Exercicio extends Model {
    static associate(models) {
      this.belongsTo(models.Equipamento, {
        foreignKey: "equipamento_id",
        as: "equipamento",
      });

      this.hasMany(models.Treino, {
        foreignKey: "exercicio_id",
        as: "treinos",
      });
    }
  }
  Exercicio.init(
    {
      nome: DataTypes.STRING,
      equipamento_id: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Exercicio",
      tableName: "exercicios",
    },
  );
  return Exercicio;
};
