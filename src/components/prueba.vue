// Proyecto Simulador de Prueba de Trabajo (Vue.js + API)
// --- Archivo: src/components/ListaProductos.vue ---

<template>
  <div>
    <h1>Lista de Productos</h1>
    <p v-if="cargando">Cargando....</p>
    <ul>
      <li v-for="producto in productos" :key="producto.id">
        {{ producto.nombre }} - ${{ producto.precio }}
      </li>
    </ul>
  </div>
  <div>
    <p>ELIMINAR PRODUCTO</p>
    <input type="number" v-model="id" placeholder="Eliminar "/>
    <button @click="eliminarProducto">Eliminar</button>
    
  </div>
</template>

<script>
export default {
  data() {
    return {
      productos: [],
      cargando: true,
      id:""
    }
  },
  methods: {
    async eliminarProducto() {
      try {
        const res = await fetch(`https://miapi.com/productos/${this.id}`, {
          method: 'DELETE'
        })
        if (!res.ok) throw new Error('Error al eliminar producto')
        this.productos = this.productos.filter(p => p.id !== this.id)
       this.id=""
      } catch (error) {
        console.error(error.message)
      }
    }
  },
  async mounted() {
    
      try {
        const res = await fetch('https://miapi.com/productos')
        if (!res.ok) throw new Error('Error al obtener productos')
        const data = await res.json() 
        this.productos = data
      } catch (error) {
        console.error(error.message)
      }finally{
        this.cargando = false
      }
    
  }
}
</script>

// --- Archivo: src/components/CrearProducto.vue ---

<template>
  <div>
    <h1>Crear Producto</h1>
    <input type="text" v-model="nombre" placeholder="Nombre">
    <input type="number" v-model="precio" placeholder="Precio">
    <button @click="crearProducto">Crear</button>
    <p v-if="mensaje">{{ mensaje }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nombre: '',
      precio: '',
      mensaje: ''
    }
  },
  methods: {
    async crearProducto() {
      if (!this.nombre || !this.precio) {
        return alert('No se permiten campos vacíos')
      }
      try {
        const res = await fetch('https://miapi.com/productos', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre: this.nombre,
            precio: parseFloat(this.precio)
          })
        })
        if (!res.ok) throw new Error('Error al crear producto')
        const data = await res.json()
        this.mensaje = 'Producto creado con éxito'
        this.nombre = ''
        this.precio = ''
      } catch (error) {
        this.mensaje = `Error: ${error.message}`
      }
    }
  }
}
</script>

// --- Archivo: src/router/index.js ---

import { createRouter, createWebHistory } from 'vue-router'
import ListaProductos from '../components/ListaProductos.vue'
import CrearProducto from '../components/CrearProducto.vue'

const routes = [
  { path: '/', component: ListaProductos },
  { path: '/crear', component: CrearProducto }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

// --- Archivo: src/App.vue ---

<template>
  <div>
    <nav>
      <router-link to="/">Lista</router-link>
      <router-link to="/crear">Crear</router-link>
    </nav>
    <router-view />
  </div>
</template>
