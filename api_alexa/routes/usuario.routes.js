const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

router.post('/registrar', usuariosController.registrarUsuario);
router.post('/login', usuariosController.iniciarSesion);

module.exports = router;
