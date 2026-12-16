var express = require('express');
var router = express.Router();
var productos = require('../data/jsonStoreSyncCamisetas');


router.get('/', function(req, res, next) {
  const camisetas = productos.getAll().filter(c => c.oferta === true);
  res.render('index', { camisetas });
});
router.get('/estilos/:estilo', function(req, res, next) {
  const estilo = req.params.estilo;
  const camisetas = productos.getByEstilo(estilo);
  if (camisetas.length === 0) {
    res.render('error', { message: "Ese estilo no existe", error: { status: "404", stack: "" } });
    return;
  }
  const colores = new Set(camisetas.map(c => c.color));
  res.render('estilo', { camisetas, estilo, colores });
});
router.get('/camiseta/:id', function(req, res, next) {
  const id = req.params.id;
  const camiseta = productos.getById(id);
  if (camiseta) {
    res.render('camiseta', { camiseta });
  } else {
    res.render('error', { message: "Esa camiseta no existe", error: { status: "404", stack: "" } });
  }
});
module.exports = router;