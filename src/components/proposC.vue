<!--IMPORTANTE DE COMO FUNCIONA AQUI EL HIJO Y EL padre
PRIMERO GUARDAMOS EN LAS VARIABLES DEL HIJO LO Q INGRESAMOS EN EL INPUT, LUEGO ESO QUE TENEMOS EN LA VARIABLES DEL HIJO LO GUARDAMOS AQUI EN EL PADRE EN LA API
CON LOS CAMPOS DE LA API

en get va de padre a hijo y en post de hijo a padre
-->
<template>
  <div>
    <formularioUsuario @crear-usuario="crearUser" />
    <p v-if="mensaje">{{ mensaje }}</p>
  </div>
</template>

<script>
import formularioUsuario from '../components/hijoC.vue';

export default {
  data() {
    return {
      mensaje: ""
    };
  },
  methods: {
    //datos es la forma de ingresar a las variables de el component ehijo 
    async crearUser(datos) {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: datos.name,
            username: datos.username,
            email: datos.email
          })
        });
        if (!res.ok) throw new Error('Error al crear usuario');
        this.mensaje = 'Usuario creado con éxito!';
      } catch (error) {
        this.mensaje = error.message;
      }
    }
  },
  components: {
    formularioUsuario
  }
};
</script>
