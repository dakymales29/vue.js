<template>
        <h1 class="text-3xl font-extralight text-center p-10">CREAR</h1>
        <div>
            <input type="text" v-model="titulo" placeholder="titulo"/>
            <input type="text" v-model="cuerpo" placeholder="cuerpo"/>
            <button @click="crearInformacion">crear</button>
            <p v-if="mensaje">{{ mensaje }}</p>

        </div>
</template>
<script>
export default {
    data(){
        return{
            titulo:"",
            cuerpo:"",
            mensaje:""
        }
    },
    methods:{
        async crearInformacion(){
            //validamos campos vacios
            if(!this.cuerpo || !this.titulo){
                return alert("No se permiten campos vacios");
            }
            
            //conexion a la api
            try {
                const conexion = await fetch('https://jsonplaceholder.typicode.com/posts',{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                    },
                    //convertimos en formato json a los datos
                    body:JSON.stringify({
                        title:this.titulo,
                        body:this.cuerpo
                    })
                })
                //validamos la conexion a la api
                if(!conexion.ok) throw new Error("ERROR AL CONECTAR A LA API")
                const datos = await conexion.json()
                //mensaje
                this.mensaje="TITULO CREADO"
                //limpiamos los input
                this.titulo =""
                this.cuerpo=""
            } catch (error) {
                this.mensaje = `Error: ${error.message}`;
                
            }

        }
    }

}
</script>