<template>
    <h1 class="text-3xl font-extralight text-center p-10">ACTUALIZAR PROPS</h1>
    <actualizarFormulario @actualizar-usuario="actualizarDatos"/>
    <p v-if="mensaje">{{ mensaje }}</p>
</template>

<script>
import actualizarFormulario from './hijoA.vue';
export default{
    data(){
        return{
            mensaje:""
        }
    },
    methods:{
        //conexion a la api
        async actualizarDatos(datos){
            try {
                  const conexion = await fetch(`https://jsonplaceholder.typicode.com/users/${datos.id}`,{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name: datos.name,
                    username: datos.username,
                    email: datos.email
                })

            })
            //validamos conexion a la api
            if(!conexion.ok) throw new Error("Error de conexion a la api")
            this.mensaje = 'Usuario actualizado con éxito!';
                
            } catch (error) {
                this.mensaje = `ERROR AL ACTUALIZAR ${error.message}`
                
            }
          
            

        }
    },
    components:{
        actualizarFormulario
    }
}

</script>