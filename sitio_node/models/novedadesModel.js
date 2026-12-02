var pool = require('./bd');

/* Listar las novedades */
async function getNovedades() {
    var query = 'select * from novedades order by id desc';
    var rows = await pool.query(query);
    return rows;
}

/* Eliminar una novedad por su ID */
async function deleteNovedades(id) {
    var query = 'delete from novedades where id = ?';
    var rows = await pool.query(query, [id]);
    return rows;
}

module.exports = { getNovedades, deleteNovedades }