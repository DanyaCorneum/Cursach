import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/main.css'

import App from './App.vue'
import router from './router'
import { useStudentsStore } from './stores/students'

const app = createApp(App)

app.use(createPinia())
useStudentsStore()
app.use(router)

app.mount('#app')
