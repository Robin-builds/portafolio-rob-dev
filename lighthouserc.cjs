const routes = require('./lib/routes.json');

const PORT = 3100;

module.exports = {
  ci: {
    collect: {
      url: routes.map((route) => `http://localhost:${PORT}${route}`),
      startServerCommand: `npm run start -- -p ${PORT}`,
      startServerReadyPattern: 'Ready',
      numberOfRuns: 3,
    },
    // El umbral es inclusivo: 0,90 pasa y 0,89 no.
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9, aggregationMethod: 'median' }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1, aggregationMethod: 'median' }],
      },
    },
  },
};
