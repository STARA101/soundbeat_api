const express = require('express');
const cors = require('cors');

const apiCanciones = require('./presentacion/api_canciones');
const apiUsuarios = require('./presentacion/api_usuarios');

const app = express();
app.use(cors());

app.use(express.json());

app.get('/health', (req, res) => 
  res.json({ status: 'ok' }));

app.use(apiCanciones);
app.use(apiUsuarios);

module.exports = app;