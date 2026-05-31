'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('usuarios', [
      {
        id: 1,
        nome: 'Prof. Roberto Silva',
        email: 'roberto@academia.com',
        senha: 'senha_criptografada_aqui', // Em produção usar bcrypt
        funcao: 'professor',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        nome: 'Lucas Aluno',
        email: 'lucas@gmail.com',
        senha: 'senha_aluno_aqui',
        funcao: 'aluno',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('usuarios', null, {});
  }
};