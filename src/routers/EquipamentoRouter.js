const {Router} = require('express')
const EquipamentoController = require('../Controller/EquipamentoController')

const equipamentosController = new EquipamentoController()

const router = Router()

router.get('/equipamentos',(req,res) => equipamentosController.pegarTodas(req,res));
router.get('/equipamentos/:id',(req,res) => equipamentosController.pegarUm(req,res));
router.post('/equipamentos',(req,res) => equipamentosController.criarNovo(req,res));
router.put('/equipamentos/:id',(req,res) => equipamentosController.AtualizarDados(req,res));
router.delete('/equipamentos:id',(req,res) => equipamentosController.deletarDados(req,res));

module.exports = router;