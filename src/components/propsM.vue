<template>
  <div>
    <h1>Listado de Tareas</h1>
    <ListaTareas :tareas="tareas" />
    <p v-if="loading">Cargando tareas...</p>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script>
import ListaTareas from './hijo4.vue'

export default {
  components: { ListaTareas },
  data() {
    return {
      tareas: [],
      loading: false,
      error: ''
    }
  },
  async mounted() {
    this.loading = true
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      if (!res.ok) throw new Error('Error al obtener tareas')
      this.tareas = await res.json()
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  }
}
</script>
