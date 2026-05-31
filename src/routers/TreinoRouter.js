const {Router} = require('express')
const TreinoController = require('../Controller/TreinoController')

const treinosController = new TreinoController()

const router = Router()

router.get('/treinos',(req,res) => treinosController.pegarTodas(req,res));
router.get('/treinos/:id',(req,res) => treinosController.pegarUm(req,res));
router.post('/treinos',(req,res) => treinosController.criarNovo(req,res));
router.put('/treinos/:id',(req,res) => treinosController.AtualizarDados(req,res));
router.delete('/treinos:id',(req,res) => treinosController.deletarDados(req,res));

module.exports = router;