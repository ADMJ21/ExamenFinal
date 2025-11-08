const express = require('express');
const router = express.Router();
const controller = require('../Controllers/vehiculo45.controller');

// Rutas principales
router.get('/', controller.mostrarTodos);
router.get('/vehiculos', controller.mostrarTodos);

// Crear
router.get('/vehiculos/crear', controller.formCrear);
router.post('/vehiculos/guardar', controller.crearVehiculo);

// Editar / Mostrar
router.get('/vehiculos/editar/:id', controller.mostrarUno);
router.post('/vehiculos/actualizar/:id', controller.actualizarVehiculo);

// Eliminar
router.post('/vehiculos/eliminar/:id', controller.eliminarVehiculo);

module.exports = router;
