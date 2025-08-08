<template>
  <h1 class="text-3xl font-extralight text-center p-10">CREAR</h1>
  <!--CREAR PRODUCTOS-->
  <div>
    <input type="text" v-model="imagen" placeholder="imagen" />
    <input type="text" v-model="descripcion" placeholder="descricpion" />
    <input type="text" v-model="precio" placeholder="precio" />
    <!--:disabled="cargando" quiere decir q se desactiva el boton si cargando es true-->
    <button @click="crearProducto" :disabled="cargando">
      {{
        cargando
          ? "CREANDO..."
          : "CREAR" /*esto quiere decir que si es true entonces aparecera CREANDO.... caso contrario CREAR*/
      }}
      <!--EN CONCLUSION: AL DAR CLIC EN CREAR SE DESACTIVA Y SE PONE CREANDO... EVITANDO ASI Q EL USUARIO DE DOBLE CLIC-->
    </button>
    <p v-if="mensaje">{{ mensaje }}</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      //variables de estado para crear producto
      imagen: "",
      descripcion: "",
      precio: "",
      mensaje: "",
      //la animacion de carga nos sirve para evitar q el usuario de clcic 2 veces al crear
      cargando: false,
    };
  },
  methods: {
    //creamos la funcion
    async crearProducto() {
      //validamos campos vacios
      if (!this.imagen || !this.descripcion || !this.precio) {
        return alert("NO SE PERMITEN CAMPOS VACIOS");
      }
      //animacion de carga
      this.cargando = true;

      try {
        //conexion a la api
        const conexion = await fetch("https://fakestoreapi.com/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          //transformamos a formato json la informacion y la almacenamos en la api con sus respectivos nombres
          body: JSON.stringify({
            image: this.imagen,
            title: this.descripcion,
            price: parseFloat(this.precio),
          }),
        });
        if (!conexion.ok) throw new Error("ERROR AL CONECTAR A LA API");
        const datos = await conexion.json();
        //mensaje
        this.mensaje = "PRODUCTO CREADO";
        //limpiamos lo inputs
        this.imagen = "";
        this.descripcion = "";
        this.precio = "";
      } catch (error) {
        //saber el motivo exacto del error con error.message
        this.mensaje = `ERROR: ${error.message}`;
      } finally {
        this.cargando = false;
      }
    },
  },
};
</script>
