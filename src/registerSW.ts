export function registerSW() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        // The service worker will be automatically registered by vite-plugin-pwa
        navigator.serviceWorker.ready.then(() => {
          console.log('Service Worker is ready');
        });
      });
    }
  }