const { Router } = require('express');
const servicioUsuarios = require('../negocio/servicio_usuarios');

const router = Router();

router.get('/usuarios', (req, res) => {

const items = servicioUsuarios.listar();

res.json(items);
});

module.exports = router;