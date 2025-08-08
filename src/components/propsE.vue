<template>
    <h1 class="text-3xl font-extralight text-center p-10">ELIMINAR PROPS</h1>
    <plantilla-eliminar @eliminar-usuario="eliminarUsuario"/>
    <p>{{ mensaje }}</p>
</template>

<script>
import plantillaEliminar from './hijoE.vue';
export default{
    data(){
        return{
            mensaje:""
        }
    },
    methods:{
        async eliminarUsuario(datos){
            try {
                //conxion a la api
            const conexion = await fetch(`https://jsonplaceholder.typicode.com/users/${datos.id}`,{
                method:"DELETE"
            })
            //validamos conexion
            if(!conexion.ok) throw new Error("ERROR AL CONECTAR A AL API");
            this.mensaje = 'Usuario eliminado con éxito!';
            
            } catch (error) {
                 this.mensaje = `ERROR AL ELIMINAR: ${error.message}`;
            }
        
            
        }
    },
    components:{
        plantillaEliminar
    }
}

</script>