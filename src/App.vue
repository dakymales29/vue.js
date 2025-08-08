<template>
  <div class="container mx-auto p-6">
    <h1 class="text-4xl font-bold text-center mb-6">MEGAMAXI</h1>
    <!--router link -> funciona como un boton <a> de enlace que me ayuda a saltar por paginas de la web SIN RECARGARLAS-->
    <nav class="flex justify-center space-x-6 mb-8">
      <router-link to="/" class="text-blue-600 hover:underline">Mostrar</router-link>
      <router-link to="/crear" class="text-blue-600 hover:underline">Crear</router-link>
      <router-link to="/actualizar" class="text-blue-600 hover:underline">Actualizar</router-link>
      <router-link to="/eliminar" class="text-blue-600 hover:underline">Eliminar</router-link>
    </nav>
<!--
<router-view /> es el lugar en tu app donde Vue Router muestra el componente 
correspondiente a la ruta actual que estás visitando.    
-->
    <router-view/>
    <hr>
    <!--EJERCICIOS-->
    <h1 class="text-3xl font-extralight text-center p-10">EJERCICIO 1</h1>
    <mostrar/>
    <crear/>
    <!--CRUD CON PROPS-->
    <br>
        <h1 class="text-3xl font-extralight text-center p-10">CRUD CON PROPS</h1>
    <propsM/>
    <!--EJERCICIO GET CON PROPS-->
            <h1 class="text-3xl font-extralight text-center p-10">GET (PROPS)</h1>
    <propsMe/>
                <h1 class="text-3xl font-extralight text-center p-10">CREAR (PROPS)</h1>

    <propsC/>

    <propsA/>

    <propsE/>
    

  </div>
</template>

<script>
import mostrar from './components/ejercicio.vue';
import crear from './components/ejercicioC.vue';
import propsM from './components/propsM.vue';
import propsMe from './components/propsMe.vue';
import propsC from './components/proposC.vue';
import propsA from './components/propsA.vue';
import propsE from './components/propsE.vue';

export default{
  components:{
    mostrar,
    crear,
    propsM,
    propsMe,
    propsC,
    propsA,
    propsE
    
  }
}
</script>


