<script setup>
    
</script>

<template>

  <!-- Componente navbar -->
    <nav class="navbar navbar-expand minha-navbar">
  <div class="container-fluid">
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <RouterLink to="/" class="nav-link" id="nav-link">Pagina inicial</RouterLink> 
        </li>
        <li class="nav-item">
          <RouterLink to="/cadastrar" class="nav-link" id="nav-link">Cadastrar</RouterLink> 
        </li>
        <li class="nav-item">
           <RouterLink to="/cadastros" class="nav-link" id="nav-link">Cadastros</RouterLink>
        </li>
      </ul>
    </div>
  </div>
</nav>
</template>

<style>
 .minha-navbar{
  background-color: #4582ec;
 }

 #nav-link{
  color:white;
 }
</style>