const express = require('express');
const router = express.Router();
const Pokemon = require('../models/pokemon');

router.post('/', async (req, res) => {
  try {
    const pokemon = await Pokemon.create(req.body);
    const message = `Le pokémon ${pokemon.name} a bien été créé.`;
    res.status(201).json({ message, data: pokemon });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
