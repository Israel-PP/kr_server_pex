'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('exercicios', [
      {
        id: 1,
        nome: 'Extensão de Pernas',
        equipamento_id: 1, // Aponta para Cadeira Extensora
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        nome: 'Puxada Aberta',
        equipamento_id: 2, // Aponta para Polia Alta
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('exercicios', null, {});
  }
};