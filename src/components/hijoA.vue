<template>
    <div>
        <input type="text" v-model="id" placeholder="id">
        <input type="text" v-model="name" placeholder="nombre">
        <input type="text" v-model="username" placeholder="user">
        <input type="email" v-model="email" placeholder="correo">
        <button @click="enviarDatos">ACTUALIZAR</button>
    </div>
</template>
<script>
export default{
    //creamos las variables de estado para controlar la plantilla de inputs en este archivo
    data(){
        return{
            id:"",
            name:"",
            username:"",
            email:""
        }
    },
    methods:{
        //creamos el $emit
        enviarDatos(){
            //validamos campos vacios
            if(!this.id || !this.name || !this.username || !this.email){
                return alert("NO SE PERMITEN CAMPOS VACIOS...");
            }
            this.$emit("actualizar-usuario",{
                id: parseInt(this.id),
                name: this.name,
                username: this.username,
                email:this.email
            })
            //limpiamos los inputs
            this.id=""
            this.name=""
            this.username=""
            this.email=""
        }
    }
}

</script>