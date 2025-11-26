import {createApp} from 'vue';
import {createPinia} from 'pinia';
import App from './App.vue';
import router from './router';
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