const {Router} = require('express')
const express = require('express')
const exercicios = require('./ExercicioRouter.js')
const usuarios = require('./UsuarioRouter.js')
const treinos = require('./TreinoRouter.js')
const equipamentos = require('./EquipamentoRouter.js')

module.exports = app => (

    app.get('/teste-rota', (req, res) => {
    res.status(200).json({ mensagem: "O index das rotas está funcionando!" });
  }),

    app.use(
        express.json(),
        exercicios,
        usuarios,
        treinos,
        equipamentos,
    )
)