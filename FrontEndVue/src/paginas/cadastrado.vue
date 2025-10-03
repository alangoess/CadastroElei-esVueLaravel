<script setup>
import 'bootstrap/dist/css/bootstrap.min.css';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

let vetor = ref({});
const route = useRoute()
const router = useRouter()

//exibir carregamento
let carregamento = ref(true)

onMounted(async ()=>{
    let id = route.params.id
    let request = await fetch(`http://127.0.0.1:8000/api/user/show/${id}`) //busca os dados de um usuario pelo id na api
    let response = await request.json() //converte para json
    vetor.value = response //atribui os dados do json no vetor
    console.log(response) //exibe os dados no log

    carregamento.value = false
})


async function remover(id){
    try {
        const request = await fetch(`http://127.0.0.1:8000/api/user/destroy/${id}`,{ //busca os dados de um usuario pelo id na api
            method: 'DELETE', //metodo para deletar 
            headers:{'Content-Type':'application/json'} //content type
        });

        const response = await request.json();
        console.log(response); //exibe no console o dado
        window.location.href = 'http://localhost:5173/cadastros';

    } catch (error) {
        console.error('Erro ao deletar:', error);
    }
}
</script>

<template>

    <div class="carregamento" v-if="carregamento">
        <img src="../complementos/loading.gif" alt="">
    </div>

<div class="containerCadastrado" v-if="!carregamento">
    <h2>Canditato</h2>
     <div class="user-box">
    <div class="candidato">
    <h3>Nome: {{ vetor.nome }}</h3>
    <h3>Partido: {{ vetor.partido }}</h3>
    <h3>Número: {{ vetor.numero_candidato }}</h3>
    <h3>Candidatura: {{ vetor.tipo_candidatura }}</h3>
    <h3>Ano: {{ vetor.ano_candidatura }}</h3>
    </div>

    <div class="btn-EditDelete">
        <button class="btnEdit"><RouterLink :to="`/editar/${vetor.id}`" class="routerLink">Editar</RouterLink></button>
        <button class="btnDelete" @click="remover(vetor.id)" >Deletar</button>
    </div>

 </div>
</div>
</template>

<style>
.containerCadastrado{
    background-color: rgba(204, 204, 204, 0.329);
    width: 70%;
    display: flex;
    justify-content: space-around; 
    flex-direction: column;
    margin: 0 auto;
    margin-top: 15rem;
    border-radius: 20px;
    
    
}

.carregamento{
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 100px;
    
}
    .user-box{
        display: flex;
        justify-content: space-between;
        margin: 0 auto;
        margin-top: 40px;
        width: 70%;
        font-family: Arial, Helvetica, sans-serif;
        font-style: italic;
        font-size: 20px;
    }

    .candidato{
        position: relative;
        right: 100px;
        text-align: start;
        width: 80%;
    }

    .btn-EditDelete{
        display: flex;
        justify-content: center;
        flex-direction: column;
        gap: 30px;
        padding: 50px;
        position: relative;
        left: 100px;
    }

    .btnDelete, .btnEdit{
        width: 25rem;
        height: 5rem;
        background-color: #4582ec;
        color: white;
        border: none;
        border-radius: 10px;
     
        .routerLink{
        color: white;
    }
    }

   

    h2{
        text-align: center;
        margin-top: 30px;
    }

    h3{
        margin: 15px;
        text-align: start;
    }

</style>