const router = require('express').Router();
const { crearDetalle, getDetalle } = require('../controllers/detalle.controller');

router.get('/', getDetalle);
router.post('/', crearDetalle);

module.exports = router;
