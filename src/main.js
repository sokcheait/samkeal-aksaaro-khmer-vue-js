import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router';
import { useAuthStore } from './stores/auth';
import { useStyleStore } from './stores/style';
import '../resources/css/app.css';
import 'flag-icons/css/flag-icons.min.css';

const app = createApp(App);
app.use(createPinia());
app.use(router);
useStyleStore(); // applies the saved colour style before the first paint
useAuthStore().validate(); // checks a saved session with the server once
app.mount('#app');
