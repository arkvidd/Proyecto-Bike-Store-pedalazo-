const pool = require('../config/db');

const crearVenta = async (req, res) => {
  const { id_usuario, id_producto, cantidad } = req.body;

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Bloquear fila del producto para evitar sobreventa simultánea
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

    // 3. Registrar venta
    const [venta] = await connection.query(
      `INSERT INTO venta (id_usuario, id_producto, cantidad, fecha)
       VALUES (?, ?, ?, NOW())`,
      [id_usuario, id_producto, cantidad]
    );

    // 4. Restar stock
    await connection.query(
      `UPDATE producto SET stock = stock - ? WHERE id_producto = ?`,
      [cantidad, id_producto]
    );

    await connection.commit();

    res.json({
      message: "Venta realizada exitosamente",
      id: venta.insertId,
    });

  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: error.message });
  } finally {
    connection.release();
  }
};

module.exports = { crearVenta };
