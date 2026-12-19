import {createApp} from 'vue';
import {createPinia} from 'pinia';
import App from './App.vue';
import router from './router';

import { registerSW } from 'virtual:pwa-register'

let updateSW: (reloadPage?: boolean) => Promise<void>

updateSW = registerSW({
  immediate: true,

  onNeedRefresh() {
    if (window.confirm('Dostępna jest nowa wersja aplikacji. Zaktualizować?')) {
      updateSW(true)
    }
  },

  onOfflineReady() {
    console.log('Aplikacja jest gotowa do pracy offline.')
  }
})

// import {keycloak, initKeycloak} from './auth/keycloak'; // zaimportuj keycloak

const app = createApp(App);

// initKeycloak()
//     .then(() => {
//         app.config.globalProperties.$keycloak = keycloak; // dostęp do keycloak w komponentach jako this.$keycloak
//         app.use(createPinia());
//         app.use(router);
//         app.mount('#app');
//     })
//     .catch((err) => {
//         console.error('Keycloak initialization failed:', err);
//     });

app.use(createPinia());
app.use(router);
app.mount('#app');