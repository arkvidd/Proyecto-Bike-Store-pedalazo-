const pool = require('../config/db');

class ProductosController {
  //  GET - Todos los productos
  async obtenerProductos(req, res) {
    try {
      const [rows] = await pool.query(`
        SELECT p.*, c.nombre_categoria 
        FROM producto p 
        INNER JOIN categoria c ON p.id_categoria = c.id_categoria
      `);
      res.json(rows);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  //  GET - Producto por ID
  async obtenerProductoPorId(req, res) {
    const { id } = req.params;
    try {
      const [rows] = await pool.query('SELECT * FROM producto WHERE id_producto = ?', [id]);
      if (rows.length === 0) return res.status(404).json({ message: 'Producto no encontrado' });
      res.json(rows[0]);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  //  POST - Crear producto
  async agregarProducto(req, res) {
    const { id_categoria, nombre, tipo, precio_producto, stock, imagen, descripcion, entrada, salida } = req.body;
    try {
      const [result] = await pool.query(
        `INSERT INTO producto (id_categoria, nombre, tipo, precio_producto, stock, imagen, descripcion, entrada, salida)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id_categoria, nombre, tipo, precio_producto, stock, imagen, descripcion, entrada, salida]
      );
      res.status(201).json({ message: 'Producto creado exitosamente', id: result.insertId });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  //  PUT - Actualizar producto
  async actualizarProducto(req, res) {
    const { id } = req.params;
    const { id_categoria, nombre, tipo, precio_producto, stock, imagen, descripcion, entrada, salida } = req.body;
    try {
      const [result] = await pool.query(
        `UPDATE producto 
        SET id_categoria=?, nombre=?, tipo=?, precio_producto=?, stock=?, imagen=?, descripcion=?, entrada=?, salida=? 
        WHERE id_producto=?`,
        [id_categoria, nombre, tipo, precio_producto, stock, imagen, descripcion, entrada, salida, id]
      );
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Producto no encontrado' });
      res.json({ message: 'Producto actualizado correctamente' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  //  DELETE - Eliminar producto
  async eliminarProducto(req, res) {
    const { id } = req.params;
    try {
      const [result] = await pool.query('DELETE FROM producto WHERE id_producto = ?', [id]);
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Producto no encontrado' });
      res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = ProductosController;
