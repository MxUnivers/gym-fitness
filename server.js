// Entrée backend — ne contient QUE le démarrage (toute la logique est en src/).
// Architecture : src/models -> src/controllers -> src/routes -> src/middlewares
const app = require('./src/app');

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Gym API (MVC) : http://localhost:${PORT}`);
  console.log('Models -> Controllers -> Routes -> Middlewares actifs. Health: GET /api/health');
});
