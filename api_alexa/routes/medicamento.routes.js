const express = require('express');
const router = express.Router();
const medicamentosController = require('../controllers/medicamentosController');

// Rutas existentes

router.post('/registrar/:usuarioId', medicamentosController.registrarMedicamento);
router.get('/historial/:usuarioId', medicamentosController.consultarHistorial);
router.put('/actualizar/:usuarioId/:medicamentoId', medicamentosController.actualizarDuracion);

module.exports = router;