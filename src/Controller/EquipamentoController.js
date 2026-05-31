const Controller = require("./Controller");
const database = require("../models")


class EquipamentoController extends Controller{
    constructor(){
        super(database.Equipamento)
    }
}

module.exports = EquipamentoController;