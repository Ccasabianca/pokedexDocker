require('dotenv').config({ quiet: true });

const express = require('express');
require('./src/db/mongoose');

const findAllPokemons = require('./src/routes/findAllPokemons');
const findPokemonById = require('./src/routes/findPokemonById');
const createPokemon = require('./src/routes/createPokemon');
const updatePokemon = require('./src/routes/updatePokemon');
const deletePokemon = require('./src/routes/deletePokemon');
const register = require('./src/routes/register');
const login = require('./src/routes/login');
const auth = require('./src/auth/auth');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use('/api/register', register);
app.use('/api/login', login);

app.use('/api/pokemons', findAllPokemons);
app.use('/api/pokemons', findPokemonById);
app.use('/api/pokemons', auth, createPokemon);
app.use('/api/pokemons', auth, updatePokemon);
app.use('/api/pokemons', auth, deletePokemon);

app.use((_req, res) => {
  res.status(404).json({ message: 'Ressource non trouvée.' });
});

app.listen(PORT, () => {
  console.log(`API démarrée sur http://localhost:${PORT}`);
});
