'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {

  async up (queryInterface, Sequelize) {
   await queryInterface.createTable('pokemons', {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    nom: { type: Sequelize.STRING(50), allowNull: false, unique: true },
    type: { type: Sequelize.STRING(30), allowNull: false },
    image: { type: Sequelize.STRING, allowNull: true },
    });
  },


  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('pokemons');
  }
};
