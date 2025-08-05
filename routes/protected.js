const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, (req, res) => {
  res.json({ message: 'Bienvenue sur votre profil sécurisé', user: req.user });
});

module.exports = router;
