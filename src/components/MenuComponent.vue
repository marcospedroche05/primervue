<template>
  <div>
    <h1>Elemento estatico</h1>
    <ul id="menu">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/cine">Cine</router-link></li>
      <li><router-link to="/musica">Musica</router-link></li>
    </ul>
    <hr />
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: "MenuComponent",
};
</script>

<style>
ul#menu li {
  display: inline;
  margin: 1rem;
}
</style>
