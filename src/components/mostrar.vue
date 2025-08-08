<template>
  <div>
    <h1 class="text-3xl font-extralight text-center p-10">MOSTRAR</h1>
    <!--ANIMACION DE CARGANDO-->
    <p v-if="cargando">CARGANDO......</p>
    <!--SI NO HAY PRODUCTOS-->
    <p v-if="!cargando && productos.length === 0">
      No hay productos disponibles
    </p>
    <!--FILTRO A-Z o Z-A-->
    <select v-model="orden" class="mb-4 p-2 border rounded">
      <option value="">Sin orden</option>
      <option value="asc">A-Z</option>
      <option value="desc">Z-A</option>
    </select>
    <!--FILTRO TIPO BOTON-->
    <!--usamos select para crear un mini menu de seleccion y le pasamos v-model: categoria-->
    <select v-model="categoria" class="mb-4 p-2 border rounded">
      <!--El valor (value) sera el de la api en este caso los nombres en ingles, la comparacion ya la hicimos en computed:{}-->
      <option value="">Todo</option>
      <option value="men's clothing">Hombre</option>
      <option value="women's clothing">Mujer</option>
      <option value="jewelery">Joyas</option>
      <option value="electronics">Electronica</option>
    </select>
    <!--BARRA DE BUSQUEDA-->
    <input
      v-model="titulo"
      placeholder="buscar por nombre"
      class="mb-4 p-2 border rounded w-full"
    />
    <!--CONTENEDOR PADRE PARA ORDENAR LOS PRODUCTOS-->
    <!--
    flex: convierte un contenedenor en un contenedor flexible
    flex-wrap: que los elementos bajen a la siguiente fila AUTOMATICAMENTE si no alcanzan
    mx-auto: Centra horizontalmente un elemento
    my-auto: Centra verticalemente un elemento
    gap: pading al rededor del elemento, esto hara q a los 4 lados no esten tan unidos los productos
    -->
    <div class="flex flex-wrap gap-5">
      <!-- V-FOR PARA RECORRER LA VARIABLE DE ESTADO-->
      <!--PARA QUE FUNCIONE EL FILTRO DEBEMOS PASAR LA FUNCION DE COMPUTED:{}, antes estaba (producto) in productos pero como ya creamos el filtro lo pasamos a esa funcion-->
      <div
        v-for="(producto) in productosFiltrados"
        :key="producto.id"
        class="p-4 bg-white rounded shadow"
      >
        <!--IMAGEN-->
        <img
          :src="producto.image"
          alt="imagenProducto"
          class="w-40 h-50 mx-auto my-auto"
        />
        <!--Titulo-->
        <p class="font-light text-sm p-4">{{ producto.title }}</p>
        <!--Precio-->
        <p class="font-bold text-xl p-4">${{ producto.price }}</p>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      //array vacio para almacenar los datos
      productos: [],
      //animacion de cargando
      cargando: true,
      //error
      error: null,
      //filtrar (tipo botones)
      categoria: "",
      //filtro input
      titulo: "",
      //orden a-z
      orden: "",
    };
  },
  async mounted() {
    try {
      //conectamos a la api
      
      const conexion = await fetch("https://fakestoreapi.com/products");
      //validamos la conexion
      if (!conexion.ok) throw new Error("ERROR AL CONECTAR A LA API");
      //transformamos en formato json
      const datos = await conexion.json();
      //almacenamos los datos en la variable de estado que es un array vacio productos:[]
      this.productos = datos;
    } catch (err) {
      //error
      this.error = "ERROR AL OBTENER DATOS";
    } finally {
      //terminar animacion de carga
      this.cargando = false;
    }
  },
  //creamos un computed:{} que nos ayudara a filtrar
  computed: {
    //creamos la funcion
    productosFiltrados() {
      /*
            --POR SEPARADO--
            //condicional si no se seleciono ninguna categoria entonces muestrame todos los productos
            if(!this.categoria) return this.productos;
            //filtramos el arreglo productos[] ya que ahi tenemos almacenado los datos de la api, lo cual ya hicimos con fetch
            //category viene de la api y la comparamos con la categoria que vamos a filtrar
            return this.productos.filter(p => p.category === this.categoria);
            //filtro con input (por titulo)
            if (!this.titulo) return this.productos
            return this.productos.filter(t => t.title.toLowerCase().includes(this.titulo.toLowerCase()));
            */
      //UNIDOS, PARA FILTRAR AMBOS A LA VEZ
      //por opcion
      //siempre usamos let en este caso
      let lista = this.productos;
      //filtrar por categoria
      if (this.categoria) {
        lista = lista.filter(
          (pCategoria) => pCategoria.category === this.categoria
        );
      }
      //por barra de busqueda
      if (this.titulo) {
        lista = lista.filter((pBarra) =>
          pBarra.title.toLowerCase().includes(this.titulo.toLowerCase())
        );
      }
      //ORDENAR DE A-Z
      if (this.orden === "asc") {
        //localeCompare es para comparar cadenas de texto y ordenarlas alfabéticamente, compara primero titulo a y b y luego hace el localeCompare su logica de orden
        //.slice() crea una copia del array orginal para trabajr en ella
        //.sort() ordena los elementos de un array deaceurdo a una logica q le pasamos es decir lo q esta dentro
        lista = lista.slice().sort((a, b) => a.title.localeCompare(b.title));
      }
      //ORDENAR Z-A
      if (this.orden === "desc") {
        lista = lista.slice().sort((a, b) => b.title.localeCompare(a.title));
      }

      //retorna la lista 
      return lista;
    },
  },
};
</script>
