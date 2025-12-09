const express = require("express");
const router = express.Router();
const { crearVenta } = require("../controllers/ventas.controller");

router.post("/", crearVenta);

module.exports = router;
