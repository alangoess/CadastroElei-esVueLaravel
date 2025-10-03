import { createRouter, createWebHistory } from 'vue-router'
import PaginaInicial from '../paginas/paginaInicial.vue' //importando a pagina inicial
import Editar from '../paginas/editar.vue' //importando a pagina editar
import Cadastros from '../paginas/cadastros.vue' //importando a pagina cadastros
import Cadastrar from '../paginas/cadastrar.vue' //importando a pagina cadastrar
import Cadastrado from '../paginas/cadastrado.vue' //importando a pagina cadastrado


// importar suas páginas


const routes = [
  { path: '/', //rota raiz
    name: 'paginainicial', 
    component: PaginaInicial
   },
  { path: '/editar/:id', //declarar parametro id para quando for usar o metodo edit, show e delete conseguir capturar o usuario pelo id
    name: 'editar', 
    component: Editar
   },
  { path: '/cadastrar', //rota para cadastrar
    name: 'cadastrar', 
    component: Cadastrar
  },
  { path: '/cadastrado/:id',  //declarar parametro id para quando for usar o metodo edit, show e delete conseguir capturar o usuario pelo id
    name: 'cadastrado', 
    component: Cadastrado 
  },
  { path: '/cadastros', //rota para ver todos os cadastros
    name: 'cadastros', 
    component: Cadastros }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
