// MIDDLEWARE logger — trace chaque appel API (page -> endpoint).
function logger(req, res, next) {
  const t = new Date().toISOString();
  console.log(`[API] ${t} ${req.method} ${req.originalUrl}`);
  next();
}
module.exports = logger;
