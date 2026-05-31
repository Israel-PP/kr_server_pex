const Controller = require("./Controller");
const database = require("../models")


class TreinoController extends Controller{
    constructor(){
        super(database.Treino)
    }

    async pegarTodos(req,res){
        try {
            const treinos = await database.treinos.findAll({
                include:[
                    {model: database.Usuario, as: 'aluno', attributes: ['nome', 'email']},
                    {model: database.Usuario, as: 'professor', attributes:['nome']},
                    {model: database.Exercicio, as: 'execicio'}
                ]
            })
            return res.status(200).json(treinos)
        } catch (error) {
            return res.status(500).json(error.message)
        }
    }
}

module.exports = TreinoController;