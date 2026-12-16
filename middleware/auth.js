function Auth(req, res, next) {
    if (req.session && req.session.logged === true) {
      return next();
    }
    res.redirect('/login');
  }
  
  module.exports = Auth;