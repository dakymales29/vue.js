<template>
  <div>
    <input type="text" v-model="id" placeholder="ID a eliminar">
    <button @click="enviarId">Eliminar</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      id: ""
    }
  },
  methods: {
    enviarId() {
      if (!this.id) {
        return alert("Campo ID vacío")
      }
      this.$emit('eliminar-user', { id: parseInt(this.id) })
      this.id = ""
    }
  }
}
</script>
---------------------
<template>
  <h1>Eliminar Usuario</h1>
  <FormularioEliminar @eliminar-user="eliminarUsuario" />
  <p>{{ mensaje }}</p>
</template>

<script>
import FormularioEliminar from './FormularioEliminar.vue'

export default {
  data() {
    return {
      mensaje: ""
    }
  },
  methods: {
    async eliminarUsuario(datos) {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${datos.id}`, {
          method: 'DELETE'
        })
        if (!res.ok) throw new Error('Error al eliminar usuario')
        this.mensaje = 'Usuario eliminado con éxito!'
      } catch (e) {
        this.mensaje = e.message
      }
    }
  },
  components: {
    FormularioEliminar
  }
}
</script>
