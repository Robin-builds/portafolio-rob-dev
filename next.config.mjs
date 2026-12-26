const root = import.meta.dirname;

// Fija la raíz para que Next no tome un package-lock.json de una carpeta superior.
const config = { turbopack: { root }, outputFileTracingRoot: root };

export default config;
