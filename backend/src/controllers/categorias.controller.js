const pool = require('../config/db');

class CategoriasController {
  //  GET - Todas las categorías
async obtenerCategorias(req, res) {
    try {
      const [rows] = await pool.query('SELECT * FROM categoria');
    res.json(rows);
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}

  //  GET - Categoría por ID
async obtenerCategoriaPorId(req, res) {
    const { id } = req.params;
    try {
      const [rows] = await pool.query('SELECT * FROM categoria WHERE id_categoria = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json(rows[0]);
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}

  //  POST - Crear categoría
async agregarCategoria(req, res) {
    const { nombre_categoria } = req.body;
    try {
    const [result] = await pool.query('INSERT INTO categoria (nombre_categoria) VALUES (?)', [nombre_categoria]);
    res.status(201).json({ message: 'Categoría creada exitosamente', id: result.insertId });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}

  //  PUT - Actualizar categoría
async actualizarCategoria(req, res) {
    const { id } = req.params;
    const { nombre_categoria } = req.body;
    try {
    const [result] = await pool.query(
        'UPDATE categoria SET nombre_categoria = ? WHERE id_categoria = ?',
        [nombre_categoria, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json({ message: 'Categoría actualizada correctamente' });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}

  //  DELETE - Eliminar categoría
async eliminarCategoria(req, res) {
    const { id } = req.params;
    try {
    const [result] = await pool.query('DELETE FROM categoria WHERE id_categoria = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json({ message: 'Categoría eliminada correctamente' });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}
}

module.exports = CategoriasController;
