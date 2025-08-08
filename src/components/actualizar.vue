<template>
  <h1 class="text-3xl font-extralight text-center p-10">ACTUALIZAR</h1>
  <div>
    <input type="number" v-model="id" placeholder="id"/>
    <input type="text" v-model="descripcion" placeholder="descricpion"/>
    <input type="text" v-model="precio" placeholder="precio"/>
    <button @click="actualizarProducto" >ACTUALIZR</button>
    <p v-if="mensaje">{{ mensaje}}</p>
  </div>
</template>
<script>
export default{
    data(){
        return{
            //modificar los datos por id
            id:"",
            descripcion:"",
            precio:"",
            mensaje:""
        };
    },
    methods:{
        async actualizarProducto(){
            //validamos campos vacios
            if (!this.id|| !this.descripcion || !this.precio) {
                return alert("NO SE PERMITEN CAMPOS VACIOS");
            }
            //conexion a la api
            try {
                const conexion = await fetch(`https://fakestoreapi.com/products/${this.id}`,{
                    method:"PUT",
                    headers:{
                        "Content-Type": "application/json",
                    },
                    body:JSON.stringify({
                        title: this.descripcion,
                        price:parseFloat(this.precio)
                    })
                })
                //validamos conexion a la api
                if(!conexion.ok) throw new Error("ERROR AL CONECTAR A LA API")
                //mensaje 
            this.mensaje="EXITO AL ACTUALIZAR"
            //limpiamos
            this.id=""
            this.descripcion=""
            this.precio =""
            } catch (error) {
                this.mensaje=`Error : ${error.message}`;
            }
        }
    }
}

</script>