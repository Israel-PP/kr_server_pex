const {Router} = require('express')
const UsuarioController = require('../Controller/UsuarioController')

const usuariosController = new UsuarioController()

const router = Router()

router.get('/usuarios',(req,res) => usuariosController.pegarTodas(req,res));
router.get('/usuarios/:id',(req,res) => usuariosController.pegarUm(req,res));
router.post('/usuarios',(req,res) => usuariosController.criarNovo(req,res));
router.put('/usuarios/:id',(req,res) => usuariosController.AtualizarDados(req,res));
router.delete('/usuarios/:id',(req,res) => usuariosController.deletarDados(req,res));
router.post('/usuarios/login', (req, res) => usuariosController.efetuarLogin(req, res));

module.exports = router;