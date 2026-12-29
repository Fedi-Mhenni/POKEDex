const express = require('express');


const app = express();


app.get('/pokemons', (req, res) => {
  res.json({ donnees: [] , page: 1 , limite : 50  , total : 0 });
});


module.exports = app;
