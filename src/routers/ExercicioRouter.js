const {Router} = require('express')
const ExercicioController = require('../Controller/ExercicioController')

const exerciciosController = new ExercicioController()

const router = Router()

router.get('/exercicios',(req,res) => exerciciosController.pegarTodas(req,res));
router.get('/exercicios/:id',(req,res) => exerciciosController.pegarUm(req,res));
router.post('/exercicios',(req,res) => exerciciosController.criarNovo(req,res));
router.put('/exercicios/:id',(req,res) => exerciciosController.AtualizarDados(req,res));
router.delete('/exercicios:id',(req,res) => exerciciosController.deletarDados(req,res));

module.exports = router;