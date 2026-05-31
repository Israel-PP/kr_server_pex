'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('treinos', [
      {
        id: 1,
        aluno_id: 2,       // Lucas Aluno
        professor_id: 1,   // Prof. Roberto
        exercicio_id: 1,   // Extensão de Pernas
        series: 4,
        repeticoes: '12 a 15',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        aluno_id: 2,       // Lucas Aluno
        professor_id: 1,   // Prof. Roberto
        exercicio_id: 2,   // Puxada Aberta
        series: 3,
        repeticoes: '10 repetições lentas',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('treinos', null, {});
  }
};