const mongoose = require('mongoose');

const pokemonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  hp: {
    type: Number,
    required: true,
    min: 0,
    max: 999,
  },
  cp: {
    type: Number,
    required: true,
    min: 0,
    max: 9999,
  },
  picture: {
    type: String,
    required: true,
  },
  types: {
    type: [String],
    required: true,
  },
  created: {
    type: Date,
    default: Date.now,
  },
});

const Pokemon = mongoose.model('Pokemon', pokemonSchema);

module.exports = Pokemon;
