<template>
    <!-- 
     :usuario es lo que esta en props en el hijo
     "usuarios" es la variable de estado q tenemos en este momento
     por lo tanto lo que hacemos es almacenar los datos de la api en nuestra variable de esta la cual almacenamos en nuestro prop lo cual va a renderizar nuestro componente  
 
    -->
<mostrarUsuarios :usuario="usuarios"/>
<p v-if="cargando">CARGANDo......</p>
</template>
<script>
//importamos la plantilla (componente hijo)
import mostrarUsuarios from '../components/hijoG.vue';

export default{
    data(){
        return{
            usuarios:[],
            cargando:true,
            mensaje:""
        }
    },
    async mounted(){
        try {
            //conexiona a la api
            const conexion = await fetch('https://jsonplaceholder.typicode.com/users')
            //validamos conexion
            if(!conexion.ok) throw new Error("Error de conexion a la api")
            //transformamos a formato json
            const datos = await conexion.json()
            //alacenamos en nustra variable la cual usaremos para pasar los datos al componente hijo
            this.usuarios = datos;
            
            
        } catch (error) {
            this.mensaje = `ERROR AL MOSTRAR USUARIOS ${error.message}`;
            
        }finally{
            this.cargando = false;
        }
    },
    components:{
        mostrarUsuarios
    }
}

</script>