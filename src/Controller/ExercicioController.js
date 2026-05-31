const Controller = require("./Controller");
const database = require("../models")


class ExercicioController extends Controller{
    constructor(){
        super(database.Exercicio)
    }
}

module.exports = ExercicioController;