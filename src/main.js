import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import { initReveal } from './lib/reveal'

initReveal(router)
createApp(App).use(router).mount('#app')
