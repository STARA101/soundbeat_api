const { Router } = require('express');
const servicioCanciones = require('../negocio/servicio_canciones');

const router = Router();

router.get('/lista', (req, res) => {

const items = servicioCanciones.listar();

res.json(items);
});

module.exports = router;