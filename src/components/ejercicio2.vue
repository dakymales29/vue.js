<template>
  <div>
    <h1>Lista de Tareas</h1>
        <p v-if="loading">CARGANDO.....</p>

    <ul>
      <li v-for="tarea in tareas" :key="tarea.id">
        {{ tarea.title }} - {{ tarea.completed }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data(){
    return{
      tareas: [],
      loading: false,
      error: ""
    }
  },
  async mounted(){
    //animacion de carga
    this.loading = true
    //conexion a la api
    try {
        const conexion = await fetch('https://jsonplaceholder.typicode.com/todos')
        //validamos conexion a la api
        if(!conexion.ok) throw new Error("Error de conexion")
        //transformamos a json y almacenmaos en nuestra variable de estado
         const datos = await conexion.json()
         this.tareas = datos
        
        
    } catch (error) {
        this.error = `Error al mostrar datos ${error.message}`;
    }finally{
        this.loading = false
    }

  }
}
</script>