# Système d’authentification Node.js/Express/MongoDB

## Fonctionnalités
- Inscription d’utilisateurs
- Connexion et génération de token JWT
- Accès à des routes protégées via token

## Installation
1. Installez les dépendances : `npm install`
2. Démarrez MongoDB localement ou modifiez l’URL dans `.env`
3. Lancez le serveur : `npm start`

## Endpoints
- `POST /api/auth/register` : inscription
- `POST /api/auth/login` : connexion (renvoie un token)
- `GET /api/protected/profile` : accès protégé (nécessite un token)

## Sécurité
- Mots de passe hachés avec bcrypt
- Authentification JWT
- Variables sensibles dans `.env`
