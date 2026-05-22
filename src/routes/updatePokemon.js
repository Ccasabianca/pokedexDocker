const express = require('express');
const router = express.Router();
const Pokemon = require('../models/pokemon');

router.put('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!pokemon) {
      return res.status(404).json({ message: 'Aucun pokémon trouvé avec cet identifiant.' });
    }
    const message = `Le pokémon ${pokemon.name} a bien été mis à jour.`;
    res.json({ message, data: pokemon });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
