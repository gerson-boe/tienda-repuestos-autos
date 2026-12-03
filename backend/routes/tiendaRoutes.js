const express = require('express');
const router = express.Router();
const controller = require('../controllers/tiendaController');

router.get('/productos', controller.listarProductos);
router.post('/productos', controller.crearProducto);
router.patch('/productos/:id/eliminar-logico', controller.eliminarLogicoProducto);

router.get('/logs', controller.listarLogs);
router.post('/logs', controller.registrarLog);

module.exports = router;