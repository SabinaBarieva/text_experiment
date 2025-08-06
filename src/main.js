import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import ProgressBar from 'primevue/progressbar'
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'
import './assets/main.css'

const app = createApp(App) // ✅ Сначала создаём

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})

app.component('ProgressBar', ProgressBar) // ✅ Только потом регистрируем компоненты

app.mount('#app') // ✅ И монтируем

