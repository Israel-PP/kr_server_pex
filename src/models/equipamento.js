"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Equipamento extends Model {
    static associate(models) {
      this.hasMany(models.Exercicio, {
        foreignKey: "equipamento_id",
        as: "exercicios",
      });
    }
  }
  Equipamento.init(
    {
      nome: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Equipamento",
      tableName: "equipamentos",
    },
  );
  return Equipamento;
};
