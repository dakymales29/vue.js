<template>
  <div>
    <h1 class="text-3xl font-extralight text-center p-10">MOSTRAR</h1>
    <p v-if="cargando">loading-----</p>
    <ol>
        <!--aqui llamamos al objeto con su respectivo index-->
      <li v-for="(titulo, index) in titulos" :key="titulo.id">
        <!--al index que obtubimos con el v-for lo almacenamos en el metodo mostrarBody y asi poder usar ese index y ocultar o mostrar-->
        <p @click="mostrarBody(index)">
          {{ titulo.id }}.- {{ titulo.title }}
        </p>
        <!--mostrar u ocultar-->
        <p v-if="titulo.mostrar"> {{ titulo.body }} </p>
      </li>
    </ol>
  </div>
</template>

<script>
export default {
  data() {
    return {
      titulos: [],
      cargando: true
    };
  },
  async mounted() {
    try {
      const conexion = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!conexion.ok) throw new Error("Error al conectar con la API");
      const datos = await conexion.json();

      // Agregar una propiedad `mostrar` a cada objeto
      //en esta linea creamos en nuestra api una nueva propiedad que se llama MOSTRAR: FALSE y asi poder usarla para poder mostrar y ocultar
      this.titulos = datos.map(titulo => ({ ...titulo, mostrar: false }));
    } catch (error) {
      console.error(error.message);
    } finally {
      this.cargando = false;
    }
  },
  methods: {
    //cambiamos el valor de mostrar
    //obtenemos el index del item q vamos a darle clic y a si poder cambiar de true a false o viceversa paraocultar o mostrar el body
    mostrarBody(index) {
      this.titulos[index].mostrar = !this.titulos[index].mostrar;
    }
  }
};
</script>
