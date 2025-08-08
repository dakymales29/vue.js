<template>
  <ul>
    <li v-for="tarea in tareas" :key="tarea.id">
      {{ tarea.title }} - {{ tarea.completed ? 'Completada' : 'Pendiente' }}
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    tareas: {
      type: Array,
      required: true
    }
  }
}
</script>
