<template>
    <div>
<input type="text" v-model="name" placeholder="nombre">
    <input type="text" v-model="username" placeholder="usuario">
    <input type="email" v-model="email" placeholder="correo">
    <button @click="enviarDatos">Crear Usuario</button>
    </div>
    
</template>
<script>
export default{
    //variables de estado para controlar los datos ingresados
    data(){
        return{
            email:"",
            username:"",
            name:""
        }
    },
    methods:{
        //validamos campos vacios 
        enviarDatos(){
            if (!this.name || !this.username || !this.email) {
                return alert("No se permiten campos vacios");
            }
            //creamos el emit para cambiar el nombre a crear-usuario para el padre y q haga lo q le decimos
            this.$emit('crear-usuario',{
                //name es como un recibido nada mas para poder usarlo en el padre, this.name ya es la variable de estado
                name: this.name,
                username:this.username,
                email:this.email
            })
            //limpiamos campos
            this.name = ""
            this.username = ""
            this.email = ""
        }
    }
}
</script>