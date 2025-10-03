import { createApp } from "vue";
import PrimeVue from "primevue/config";
import App from "./App.vue";
import { createPinia } from "pinia";
import router from "./router";
import "./style.css";
import Aura from "@primeuix/themes/aura";
import "primeicons/primeicons.css";

const app = createApp(App);

app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
});

app.use(createPinia());
app.use(router);

app.mount("#app");
