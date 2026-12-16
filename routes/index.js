var express = require('express');
var router = express.Router();
var productos = require('../data/jsonStoreSyncCamisetas');


router.get('/', function(req, res, next) {
  const camisetas = productos.getAll().filter(c => c.oferta === true);
  res.render('index', { camisetas });
});

module.exports = router;