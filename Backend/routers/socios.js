const express = require('express');
const router = express.Router();
const { mostrarSocios } = require('../controllers/socios.js');

router.get('/socios', mostrarSocios);

module.exports = router;
