const repoCancion = require('../datos/repo_canciones');

// Listar menü (delegaciön directa a datos)
function listar() {
    return repoCancion.listar();
}

module.exports = { listar };