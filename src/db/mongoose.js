const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pokemon-api-rest';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connexion à MongoDB réussie.'))
  .catch((err) => console.error('Erreur de connexion MongoDB :', err.message));

module.exports = mongoose;
