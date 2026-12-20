// APP Express — câblage : middlewares -> routes -> 404 -> erreurs.
// Architecture : models/ -> controllers/ -> routes/ -> middlewares/
const express = require('express');
const cors = require('cors');
const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const { routes, specialRoutes } = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);

specialRoutes(app);
for (const { path, router } of routes) {
  app.use(`/api${path}`, router);
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
