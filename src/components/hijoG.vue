<template>
    <div>
        <ol v-for="(usuarios) in usuario" :key="usuarios.id">
            <li>
                {{ usuarios.name }} - {{ usuarios.username }} - {{ usuarios.email }}
            </li>
        </ol>
    </div>

</template>

<script>
export default{
    //para mostrar datos de la api
    props:{
        usuario:{
            type:Array,
            required:true
        }

    }

}

</script>