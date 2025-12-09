const express = require('express');
const CategoriasController = require('../controllers/categorias.controller');
const auth = require('../middleware/auth');

const router = express.Router();
const categoriasController = new CategoriasController();

router.get('/', auth, (req, res) => categoriasController.obtenerCategorias(req, res));
router.get('/:id', auth, (req, res) => categoriasController.obtenerCategoriaPorId(req, res));
router.post('/', auth, (req, res) => categoriasController.agregarCategoria(req, res));
router.put('/:id', auth, (req, res) => categoriasController.actualizarCategoria(req, res));
router.delete('/:id', auth, (req, res) => categoriasController.eliminarCategoria(req, res));

module.exports = router;
