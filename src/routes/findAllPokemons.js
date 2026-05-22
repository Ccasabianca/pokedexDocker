const express = require('express');
const router = express.Router();
const Pokemon = require('../models/pokemon');

router.get('/', async (req, res) => {
  try {
    const pokemons = await Pokemon.find();
    const message = `${pokemons.length} pokémons trouvés.`;
    res.json({ message, data: pokemons });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
