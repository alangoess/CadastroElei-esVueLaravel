<script setup>


</script>

<template>

    <div class="containerPagInicial">
        <h1>Sistema de Eleições</h1>

        <div class="btn-box">
            <button class="btn-candidato"><RouterLink to="/cadastros" class="nav-link">Ver Candidatos</RouterLink></button>
            <button class="btn-candidato"><RouterLink to="/cadastrar" class="nav-link">Criar Candidato</RouterLink></button>
        </div>
    </div>

</template>

<style>
 .containerPagInicial{
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 0 auto;
    margin-top: 250px;
    background-color: #4582ec;
    width: 50%;
    height: 30rem;
    border-radius: 30px;

    h1{
        color: white;
    }
 }

 .btn-box{
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 30px;
    padding: 30px;
    gap: 20px;
 }

 .btn-candidato{
    width:30rem;
    height: 50px;
    border: none;
    border-radius: 10px;
    font-size: 20px;
 }

 .btn-candidato:hover{
    background-color: rgb(228, 228, 228);
    font-size: 20px;
 }
</style>