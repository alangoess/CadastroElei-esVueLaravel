<script setup>
import {RouterView} from 'vue-router' // importando o RouterView do vue-router
import 'bootstrap/dist/css/bootstrap.min.css'; // importando o css do bootstrap
import navbar from './components/navbar.vue'; // importando o componente navbar
</script>

<template>

<navbar></navbar>   <!-- importando o componente navbar -->

<Router-view></Router-view>  <!-- onde as rotas vao ser carregadas -->
</template>

<style scoped>

</style>
