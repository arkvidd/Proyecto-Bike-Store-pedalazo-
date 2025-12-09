const pool = require('../config/db');
const bcrypt = require('bcrypt');
require('dotenv').config();


// GET TODOS LOS USUARIOS

const getUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id_usuario, nombre, apellido, cedula, correo, telefono, id_rol FROM usuario'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener usuarios", error });
  }
};



// GET USUARIO POR ID

const getUsuarioById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT id_usuario, nombre, apellido, cedula, correo, telefono, id_rol FROM usuario WHERE id_usuario = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ msg: "Error en la base de datos", error });
  }
};


// REGISTRAR USUARIO (POST)

const registerUsuario = async (req, res) => {
  const { nombre, apellido, cedula, correo, telefono, contraseña, id_rol } = req.body;

  try {
    // Validar correo único
    const [exist] = await pool.query('SELECT correo FROM usuario WHERE correo = ?', [correo]);

    if (exist.length > 0) {
      return res.status(400).json({ msg: "El correo ya está registrado" });
    }

    const passHash = await bcrypt.hash(contraseña, 10);

    const [result] = await pool.query(
      `INSERT INTO usuario (nombre, apellido, cedula, correo, telefono, contraseña, id_rol) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, cedula, correo, telefono, passHash, id_rol ?? 2] // por defecto rol 2
    );

    res.json({ msg: "Usuario registrado", id: result.insertId });
  } catch (error) {
    res.status(500).json({ msg: "Error al registrar usuario", error });
  }
};


// ACTUALIZAR USUARIO (PUT)

const updateUsuario = async (req, res) => {
  const { id } = req.params;

  const campos = {
    nombre: req.body.nombre,
    apellido: req.body.apellido,
    cedula: req.body.cedula,
    correo: req.body.correo,
    telefono: req.body.telefono,
    id_rol: req.body.id_rol
  };

  try {
    // Si viene contraseña → encriptar
if (req.body.contraseña) {
  campos.contraseña = req.body.contraseña; 
}


    // Eliminar campos vacíos
    const camposValidos = Object.fromEntries(
      Object.entries(campos).filter(([key, value]) => value !== undefined && value !== '')
    );

    if (Object.keys(camposValidos).length === 0) {
      return res.status(400).json({ msg: "No enviaste datos para actualizar" });
    }

    const keys = Object.keys(camposValidos);
    const values = Object.values(camposValidos);

    const consultaSQL = `
      UPDATE usuario SET ${keys.map(k => `${k} = ?`).join(', ')} 
      WHERE id_usuario = ?
    `;

    values.push(id);

    await pool.query(consultaSQL, values);

    res.json({ msg: "Usuario actualizado correctamente" });

  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar usuario", error });
  }
};


// EXPORTAR

module.exports = {
  getUsuarios,
  getUsuarioById,
  registerUsuario,
  updateUsuario
};
