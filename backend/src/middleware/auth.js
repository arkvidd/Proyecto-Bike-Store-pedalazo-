const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = (req, res, next) => {
  // Si envías este header en Thunder Client, NO PIDE TOKEN
  if (req.headers['no-token'] === 'true') {
    return next();
  }

  // Extraer token del header Authorization (espera "Bearer <token>")
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token requerido en formato Bearer' });
  }

  const token = authHeader.split(' ')[1];  // Obtener el token después de "Bearer "

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};

module.exports = auth;