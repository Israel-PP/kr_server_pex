const Controller = require("./Controller");
const database = require("../models");

class UsuarioController extends Controller {
  constructor() {
    super(database.Usuario);
  }

  async efetuarLogin(req, res) {
    const { email, senha } = req.body;
    try {
      const usuario = await database.Usuario.findOne({
        where: { email: email },
      });
      if (!usuario) {
        return res.status(401).json({ message: "Email ou senha não invalido" });
      }
      if (usuario.senha !== senha) {
        return res.status(401).json({ message: "Email ou senha não invalido" });
      }
      return res.status(200).json({
        mensagem: "Login efetuado com sucesso!",
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
        },
      });
    } catch (error) {
      return res
        .status(500)
        .json({ erro: `Erro no servidor ao tentar logar: ${error.message}` });
    }
  }
}

module.exports = UsuarioController;
