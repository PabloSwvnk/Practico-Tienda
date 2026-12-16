var express = require('express');
var router = express.Router();
var productos = require('../data/jsonStoreSyncCamisetas');
var Auth = require('../middleware/auth');

const ADMIN = { user: 'admin', pass: '1234' };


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

router.get('/nosotros', function(req, res, next) {
  res.render('nosotros');
});


router.get('/login', function(req, res, next) {
  res.render('login');
});

router.post('/login', function(req, res, next) {
  if (req.body.user === ADMIN.user && req.body.pass === ADMIN.pass) {
    req.session.logged = true;
    res.redirect('/');
  } else {
    res.render('login', { errores: ['Usuario o contraseña incorrectos'] });
  }
});

router.get('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});
router.post('/camisetas/borrar', Auth, function(req, res, next) {
  productos.remove(req.body.id);
  res.redirect('/');
});
module.exports = router;