import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './rotas' // importando o router

createApp(App) // criando a aplicacao com o componente App
.use(router)  // usando o router na aplicacao
.mount('#app') // montando a aplicacao no elemento com id app
