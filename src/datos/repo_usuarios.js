const fs = require('fs');
const path = require('path');

const rutaUsuarios = path.join(__dirname, 'usuarios.json');

function leerUsuarios() {
    try {
        const data = fs.readFileSync(rutaUsuarios, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error al leer usuarios.json:', error);
        return [];
    }
}

module.exports = { listar: leerUsuarios, };