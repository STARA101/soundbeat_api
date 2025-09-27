const repoUsuarios = require('../datos/repo_usuarios');

// Listar menü (delegaciön directa a datos)
function listar() {
    return repoUsuarios.listar();
}

module.exports = { listar };