class Controller {
  constructor(model) {
    this.model = model;
  }

  async pegarTodas(req, res) {
    try {
      const listaDeRegistro = await this.model.findAll();
      return res.status(200).json(listaDeRegistro);
    } catch (error) {
      return res.status(500).json(`Erro na solicitação ${error.message}`);
    }
  }

  async pegarUm(req, res) {
    const { id } = req.params;
    try {
      const listarUmRegistro = await this.model.findByPk(id);
      if (!listarUmRegistro) {
        return res.status(404).json({ mensagem: "Regristo não encontrado" });
      }
      return res.status(200).json(listarUmRegistro);
    } catch (error) {
      return res.status(500).json(`Erro na requisição ${error.message}`);
    }
  }

  async criarNovo(req, res) {
    const Dados = req.body;
    try {
      const CriarRegristro = await this.model.create(Dados);
      res.status(200).json(CriarRegristro);
    } catch (error) {
      res.status(500).json(`Dados não registrados ${error.message}`);
    }
  }

  async AtualizarDados(req, res) {
    const { id } = req.params;
    const Dados = req.body;
    try {
      const [foiAtualizado] = await this.model.update(Dados, {
        where: { id: Number(id) },
      });
      if (!foiAtualizado) {
        return res.status(404).json(`Registro não localizado para atualizar`);
      }
      return res.status(200).json(`Registro atualizado`);
    } catch (error) {
      return res
        .status(500)
        .json(`Registro não fou atualizado ${error.message}`);
    }
  }

  async deletarDados(req, res) {
    const { id } = req.params;
    try {
      const foiExcluido = await this.model.destroy({
        where: { id: Number(id) },
      });
      if (!foiExcluido) {
        res.status(404).json(`Registro não localizado para deletar`);
      }
      res.status(200).json(`Resgistro deletado`);
    } catch (error) {
      res.status(500).json(`Registro não pode ser deletado ${error.message}`);
    }
  }
}

module.exports = Controller;
