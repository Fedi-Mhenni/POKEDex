'use strict';

const pokemons = [
  { nom: 'Bulbizarre', type: 'Plante', image: null },
  { nom: 'Salamèche', type: 'Feu', image: null },
  { nom: 'Carapuce', type: 'Eau', image: null },
  { nom: 'Pikachu', type: 'Électrik', image: null },
  { nom: 'Évoli', type: 'Normal', image: null },
  { nom: 'Mewtwo', type: 'Psy', image: null },
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('pokemons', pokemons);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('pokemons', {
      nom: pokemons.map((pokemon) => pokemon.nom),
    });
  },
};
