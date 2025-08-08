<template>
    <input type="text" v-model="id" placeholder=" ingreseID"/>
    <button @click="enviarId">ELIMINAR</button>
    
</template>

<script>
export default{
    data(){
        return{
            id:""
        }
    },
    methods:{
        //creamos el $emit
        enviarId(){
            if(!this.id){
                return alert("NO SE PERMITEN CAMPOS VACIOS");
            }
            this.$emit("eliminar-usuario",{
                id: parseInt(this.id)
            })
            //limpiamos le input
            this.id =""

        }

    }
}
</script>