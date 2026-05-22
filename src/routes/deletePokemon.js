const express = require('express');
const router = express.Router();
const Pokemon = require('../models/pokemon');

router.delete('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndDelete(req.params.id);
    if (!pokemon) {
      return res.status(404).json({ message: 'Aucun pokémon trouvé avec cet identifiant.' });
    }
    const message = `Le pokémon ${pokemon.name} a bien été supprimé.`;
    res.json({ message, data: pokemon });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
