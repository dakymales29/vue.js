import { createRouter, createWebHistory } from 'vue-router'

// importar los componentes
import Crear from '../components/crear.vue'
import Leer from '../components/mostrar.vue'
import Actualizar from '../components/actualizar.vue'
import Eliminar from '../components/eliminar.vue'

// definir las rutas
const routes = [
  { path: '/', redirect: '/leer' }, // ruta por defecto
  { path: '/crear', component: Crear },
  { path: '/leer', component: Leer },
  { path: '/actualizar', component: Actualizar },
  { path: '/eliminar', component: Eliminar }
]

// crear el router
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
