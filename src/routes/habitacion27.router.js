const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitacion27.controller');

// Ruta para listar todas las habitaciones
router.get('/', controller.index);
// Ruta para mostrar el formulario de creación de una habitación
// Se define antes de la ruta con parámetro para evitar conflictos
router.get('/create', controller.create);
// Ruta para mostrar los detalles de una habitación específica por ID
router.get('/:id', controller.show);
// Ruta para procesar la creación de una nueva habitación
router.post('/', controller.store);

module.exports = router;