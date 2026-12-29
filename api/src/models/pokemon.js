const { DataTypes } = require('sequelize');   // les types : texte, nombre...
const sequelize = require('./db');            // ta connexion à la base


// description d'un Pokémon
const Pokemon = sequelize.define('Pokemon', {
  nom: { type: DataTypes.STRING(50), allowNull: false },
  type: { type: DataTypes.STRING(30), allowNull: false },
  image: { type: DataTypes.STRING, allowNull: true },
}, {
  tableName: 'pokemons',
  timestamps: false,
});


module.exports = Pokemon;