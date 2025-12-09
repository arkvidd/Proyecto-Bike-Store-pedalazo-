const pool = require('../config/db');

// GET DETALLES

const getDetalle = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT d.*, p.nombre AS producto, v.id_venta 
      FROM detalle_venta d
      INNER JOIN producto p ON d.id_producto = p.id_producto
      INNER JOIN venta v ON d.id_venta = v.id_venta
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// POST - CREAR DETALLE + DESCONTAR STOCK

const crearDetalle = async (req, res) => {
  const { id_venta, id_producto, cantidad } = req.body;

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // 1. Obtener y bloquear stock
    const [producto] = await connection.query(
      "SELECT stock FROM producto WHERE id_producto = ? FOR UPDATE",
      [id_producto]
    );

    if (producto.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    const stockActual = producto[0].stock;

    // 2. Validar stock
    if (cantidad > stockActual) {
      await connection.rollback();
      return res.status(400).json({
        message: `Stock insuficiente. Solo quedan ${stockActual} unidades.`,
      });
    }

    // 3. Insertar detalle
    const [detalle] = await connection.query(
      `INSERT INTO detalle_venta (id_venta, id_producto, cantidad)
       VALUES (?, ?, ?)`,
      [id_venta, id_producto, cantidad]
    );

    // 4. Restar stock
    await connection.query(
      `UPDATE producto SET stock = stock - ? WHERE id_producto = ?`,
      [cantidad, id_producto]
    );

    await connection.commit();

    res.json({
      message: "Detalle creado correctamente",
      id_detalle: detalle.insertId,
    });

  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: error.message });
  } finally {
    connection.release();
  }
};


// EXPORTAR

module.exports = {
  getDetalle,
  crearDetalle
};
