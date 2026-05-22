const express = require('express');
const router = express.Router();
const User = require('../models/user');

router.post('/', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Veuillez fournir un nom d\'utilisateur et un mot de passe.' });
    }

    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(409).json({ message: 'Ce nom d\'utilisateur est déjà utilisé.' });
    }

    const user = await User.create({ username, password });
    const message = `L'utilisateur ${user.username} a bien été créé.`;
    res.status(201).json({ message, data: { id: user._id, username: user.username } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
