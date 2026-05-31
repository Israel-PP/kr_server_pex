const express = require('express');
const routers = require('./routers')
const cors = require('cors');

const app = express();

app.use(cors());

app.use(express.json());

routers(app)

app.get('/teste', (req, res) => {
  res
    .status(200)
    .send({ mensagem: 'boas-vindas à API' });
});

module.exports = app;
