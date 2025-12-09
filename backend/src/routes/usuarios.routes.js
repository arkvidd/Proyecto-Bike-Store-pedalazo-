const router = require('express').Router();
const { getUsuarios, getUsuarioById, registerUsuario, updateUsuario } = require('../controllers/usuarios.controller');

// Obtener TODOS los usuarios
router.get('/', getUsuarios);

// Obtener usuario por ID
router.get('/:id', getUsuarioById);

// Registrar usuario
router.post('/', registerUsuario);

// Actualizar usuario
router.put('/:id', updateUsuario);

module.exports = router;
