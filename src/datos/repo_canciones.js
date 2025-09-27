const fs = require('fs');
const path = require('path');

const rutaCanciones = path.join(__dirname, 'canciones.json');

function leerCanciones() {
    try {
        const data = fs.readFileSync(rutaCanciones, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error al leer canciones.json:', error);
        return [];
    }
}

module.exports = { listar: leerCanciones, };