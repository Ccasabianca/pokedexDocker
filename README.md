Pokédex Docker

API Node.js 20 sur le port 3001
MongoDB 7 avec données persistées dans le volume mongo-data
Mongo Express comme interface sur le port 8081

Les trois services tournent dans un réseau bridge pokedex-net.

----------

Démarrage :

docker compose up --build -d

Seeder au premier lancement :

docker compose exec api npm run seed

----------

Les URLs :

API : 

http://localhost:3001/api/pokemons

Mongo Express :

http://localhost:8081 ( login : admin / mdp1234)

Routes principales :

| Méthode | Route | Auth requise |
|---|---|---|
| POST | /api/register | non |
| POST | /api/login | non |
| GET | /api/pokemons | non |
| GET | /api/pokemons/:id | non |
| POST | /api/pokemons | oui |
| PUT | /api/pokemons/:id | oui |
| DELETE | /api/pokemons/:id | oui |


Le seed crée un compte admin (admin / mdp1234). L'appel à /api/login renvoie un JWT à passer en header Authorization: Bearer <token> sur les routes protégées.

----------

Variables d'environnement

Tout est dans .env à la racine du projet

En cas de modifiaction d'un user ou mot de passe, il faut rebuild l'ensemble : 

docker compose down -v
docker compose up --build -d
docker compose exec api npm run seed