import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import CineComponent from "./components/CineComponent.vue";
import MusicaComponent from "./components/MusicaComponent.vue";

//UN ARRAY CON LAS RUTAS DE NAVEGACION
const myRoutes = [
  { path: "/", component: HomeComponent },
  { path: "/musica", component: MusicaComponent },
  { path: "/cine", component: CineComponent },
];

//CREAMOS UNA VARIABLE PARA EL ROUTER INDICANDO EL TIPO DE NAVEGACIÓN Y LAS RUTAS
const router = createRouter({
  history: createWebHistory(),
  routes: myRoutes,
});

//LA CONSTANTE ROUTER ES LA QUE UTILIZARA EL FICHERO main.js
//DEBEMOS EXPORTARLA PARA QUE SEA UTILIZADA
export default router;
