const pool = require('../config/db');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// LOGIN
const login = async (req, res) => {
  const { correo, contraseña } = req.body;
  try {
    const [rows] = await pool.query(
      'SELECT * FROM usuario WHERE correo = ? AND contraseña = ?',
      [correo, contraseña]
    );

    if (rows.length === 0)
      return res.status(401).json({ message: 'Credenciales incorrectas' });

    const user = rows[0];
    const token = jwt.sign(
      {
        id_usuario: user.id_usuario,
        correo: user.correo,
        id_rol: user.id_rol,
      },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '8h' }
    );

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REGISTRO
const register = async (req, res) => {
  const { nombre, apellido, correo, contraseña, telefono, id_rol } = req.body;

  try {
    // Validar campos
    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    // Verificar si existe un usuario con ese correo
    const [existe] = await pool.query(
      'SELECT correo FROM usuario WHERE correo = ?',
      [correo]
    );

    if (existe.length > 0) {
      return res.status(400).json({ message: 'El correo ya está registrado' });
    }

    // Insertar usuario
    await pool.query(
      `INSERT INTO usuario (nombre, apellido, correo, contraseña, telefono, id_rol)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, correo, contraseña, telefono || '', id_rol || 2]
    );

    res.status(201).json({ message: 'Usuario registrado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { login, register };
