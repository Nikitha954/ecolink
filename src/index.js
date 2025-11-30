// Compatibility shim for Catalyst React plugin
// The project uses Vite and `src/main.jsx` as the real entrypoint.
// This file exists so the zcatalyst-cli-plugin-react validation (which
// expects a file at src/index.js) passes during `catalyst deploy`.

// No runtime logic here — importing the app entry would cause duplicate
// runs in development. Keep it empty on purpose.

export {}; 
