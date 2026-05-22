require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env'), quiet: true });
const mongoose = require('mongoose');
const Pokemon = require('../models/pokemon');
const User = require('../models/user');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pokemon-api-rest';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'mdp1234';

const pokemons = [
  {
    name: 'Bulbizarre',
    hp: 25,
    cp: 5,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
    types: ['Plante', 'Poison'],
  },
  {
    name: 'Salam\u00e8che',
    hp: 28,
    cp: 6,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/004.png',
    types: ['Feu'],
  },
  {
    name: 'Carapuce',
    hp: 21,
    cp: 4,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/007.png',
    types: ['Eau'],
  },
  {
    name: 'Pikachu',
    hp: 21,
    cp: 7,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/025.png',
    types: ['\u00c9lectrik'],
  },
  {
    name: 'Rondoudou',
    hp: 25,
    cp: 3,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/039.png',
    types: ['Normal', 'F\u00e9e'],
  },
  {
    name: 'Racaillou',
    hp: 26,
    cp: 6,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/074.png',
    types: ['Roche', 'Sol'],
  },
  {
    name: 'Psykokwak',
    hp: 16,
    cp: 5,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/054.png',
    types: ['Eau'],
  },
  {
    name: 'Insecateur',
    hp: 24,
    cp: 8,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/123.png',
    types: ['Insecte', 'Vol'],
  },
  {
    name: 'Dracolosse',
    hp: 30,
    cp: 10,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/149.png',
    types: ['Dragon', 'Vol'],
  },
  {
    name: '\u00c9voli',
    hp: 20,
    cp: 5,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/133.png',
    types: ['Normal'],
  },
  {
    name: 'Mewtwo',
    hp: 35,
    cp: 12,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/150.png',
    types: ['Psy'],
  },
  {
    name: 'Ronflex',
    hp: 40,
    cp: 4,
    picture: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/143.png',
    types: ['Normal'],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connexion \u00e0 MongoDB r\u00e9ussie.');

    await Pokemon.deleteMany();
    console.log('Collection pokemons vid\u00e9e.');

    const created = await Pokemon.insertMany(pokemons);
    console.log(`${created.length} pok\u00e9mons ins\u00e9r\u00e9s avec succ\u00e8s.`);

    const existingAdmin = await User.findOne({ username: ADMIN_USERNAME });
    if (existingAdmin) {
      await User.deleteOne({ username: ADMIN_USERNAME });
      console.log(`Ancien utilisateur ${ADMIN_USERNAME} supprim\u00e9.`);
    }

    const admin = await User.create({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD });
    console.log(`Utilisateur admin ${admin.username} cr\u00e9\u00e9 avec succ\u00e8s.`);

    await mongoose.connection.close();
    console.log('Connexion ferm\u00e9e.');
  } catch (err) {
    console.error('Erreur lors du seed :', err.message);
    process.exit(1);
  }
}

seed();
