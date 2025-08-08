<template>
  <h1 class="text-3xl font-extralight text-center p-10">ELIMINAR</h1>
  <div>
    <input type="number" v-model="id" placeholder="ID"/>
    <button @click="eliminarProducto">ELIMINAR</button>
    <p v-if="mensaje">{{ mensaje }}</p>
  </div>


</template>
<script>
export default{
    data(){
        return{
            //eliminamos por id
            id:"",
            mensaje:""
        }
    },
    methods:{
        async eliminarProducto(){
            //validamos campo vacios
            if(!this.id){
                return alert("NO SE PERMITEN CAMPOS VACIOS")
            }

            try {
                //CONEXION A LA API
            const conexion = await fetch(`https://fakestoreapi.com/products/${this.id}`,{
                method:"DELETE",
            })
            //validamos la conexion
            if(!conexion.ok) throw new Error("ERROR AL CONECTAR A LA API")
            //mensaje
            this.mensaje = "ELIMANDO NO HAY VUELTA ATRAS XDXD"
            //limpiamos 
            this.id=""
                
            } catch (error) {
                this.mensaje=`ERROR: ${error.message}`;
            }
            
            
        }
    }
}

</script>