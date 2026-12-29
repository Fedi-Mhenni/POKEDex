const express = require('express');
const pokemon = require('./models/pokemon');


const app = express();
const limite = 50;


app.get('/pokemons', async(req, res) => {
  const { rows, count } = await pokemon.findAndCountAll({
  limit: limite,               // 50 lignes au maximum
  order: [['id', 'ASC']],  // triées par id
});
  res.json({ donnees: rows , page: 1 , limite : limite  , total : count });
});


module.exports = app;
