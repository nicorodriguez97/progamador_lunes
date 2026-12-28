var pool = require('./bd');

/* 1. Listar novedades */
async function getNovedades() {
    var query = 'select * from novedades order by id desc';
    var rows = await pool.query(query);
    return rows;
}

/* 2. Eliminar novedad por ID */
async function deleteNovedades(id) {
    var query = 'delete from novedades where id = ?';
    var rows = await pool.query(query, [id]);
    return rows;
}

/* 3. Insertar nueva novedad */
async function insertNovedad(obj) {
    try {
        var query = 'insert into novedades set ?';
        var rows = await pool.query(query, [obj]);
        return rows;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

/* 4. Traer una sola novedad por ID para cargar en el formulario de edición */
async function getNovedadById(id) {
    var query = 'select * from novedades where id = ?';
    var rows = await pool.query(query, [id]);
    return rows[0];
}

/* 5. Actualizar novedad por ID */
async function modificarNovedadById(obj, id) {
    try {
        var query = 'update novedades set ? where id = ?';
        var rows = await pool.query(query, [obj, id]);
        return rows;
    } catch (error) {
        throw error;
    }
}

/* 6. Buscar novedades por palabra clave */
async function buscarNovedades(busqueda) {
    var query = "select * from novedades where titulo like ? or subtitulo like ? or cuerpo like ?";
    var rows = await pool.query(query, ['%' + busqueda + '%', '%' + busqueda + '%', '%' + busqueda + '%']);
    return rows;
}

module.exports = { getNovedades, deleteNovedades, insertNovedad, getNovedadById, modificarNovedadById, buscarNovedades }