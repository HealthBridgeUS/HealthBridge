// This configuration overrides/extends the main vite.config.ts
// It disables the error overlay in development mode

export default {
  server: {
    hmr: {
      overlay: false
    }
  }
};