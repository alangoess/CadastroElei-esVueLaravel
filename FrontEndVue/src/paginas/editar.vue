<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

// declarando variaveis reativas
let nome = ref('');
let partido = ref('');
let numeroCandidato = ref('');
let anoCandidatura = ref('');
let tipoCandidatura = ref('');

const route = useRoute() //serve para acessar as informações da rota atual

let id = route.params.id //é usado para acessar o valor de um parâmetro dinâmico definido na rota.

let carregamento = ref(true)

onMounted(async ()=>{
    try{
    const res = await fetch(`http://127.0.0.1:8000/api/user/show/${id}`); //busca os dados de um usuario pelo id na api
    if (!res.ok) throw new Error('Erro ao buscar dados do cadastro');
    const data = await res.json(); //retorna os dados em json

    //retorna os dados destrinchados e deixa eles no input
    nome.value = data.nome; //pega o nome que o json gerou
    partido.value = data.partido; //pega o partido que o json gerou
    numeroCandidato.value = data.numero_candidato; //pega o numero do candidato que o json gerou
    anoCandidatura.value = data.ano_candidatura; //pega o ano da candidatura que o json gerou
    tipoCandidatura.value = data.tipo_candidatura; //pega o tipo de candidatura que o json gerou
    }catch(error){
        console.error('Erro ao carregar dados:', error); //retorna o erro se nao conseguir retornar esses dados
    }

    carregamento.value = false
})

async function enviar(){ //função enviar
  try{
    let request = await fetch(`http://127.0.0.1:8000/api/user/update/${id}`, { //busca os dados de um usuario pelo id na api
    method: 'PUT', //metodo para modificar
    headers: {'Content-Type': 'application/json'}, //content type
    body: JSON.stringify({
       /*nome que está na tabela |*/nome: nome.value, //nome que está no input
       /*nome que está na tabela |*/partido: partido.value, //nome que está no input
       /*nome que está na tabela |*/numero_candidato: numeroCandidato.value, //nome que está no input
       /*nome que está na tabela |*/ano_candidatura: anoCandidatura.value, //nome que está no input
      /*nome que está na tabela |*/tipo_candidatura: tipoCandidatura.value //nome que está no input

    })
  })

  let response = await request.json() //retorna dados em json
  console.log(response) //mostra no log os dados em json
  }catch(error){
    console.error('erro ao enviar dados', error) //gera um erro se der falha
  }

  
}
</script>

<template>

  <div class="carregamento" v-if="carregamento">
    <img src="../complementos/loading.gif" alt="">
  </div>
<div class="input-box" v-if="!carregamento">
    <h3>Cadastrar Candidato</h3>
    <form class="row g-3" @submit.prevent="enviar"> <!-- função enviar -->
  <div class="col-md-6">
    <label class="form-label">Nome do candidato</label>
   <input type="text" class="form-control" v-model="nome"><!-- valor para ser amazenado na variavel -->
  </div>
 <div class="col-md-6">
    <label class="form-label">Partido</label>
    <input type="text" class="form-control" v-model="partido"><!-- valor para ser amazenado na variavel -->
  </div>
  <div class="col-12">
    <label for="inputAddress" class="form-label">Número do Candidato</label>
    <input type="text" class="form-control" v-model="numeroCandidato"><!-- valor para ser amazenado na variavel -->
  </div>
  <div class="col-md-6">
    <label for="inputCity" class="form-label">Ano da Candidatura</label>
    <input type="text" class="form-control" v-model="anoCandidatura"><!-- valor para ser amazenado na variavel -->
  </div>
  
  <div class="col-md-6">
    <label for="inputCity" class="form-label">Tipo Candidatura</label>
    <input type="text" class="form-control" v-model="tipoCandidatura"><!-- valor para ser amazenado na variavel -->
  </div>

  <!-- <div class="col-md-4">
    <label for="inputState" class="form-label">Tipo de Candidatura</label>
    <select id="inputState" class="form-select" v-model="tipoCandidatura">
      <option selected>Escolha...</option>
      <option>Presidente</option>
      <option>Senador</option>
      <option>Deputado Federal</option>
      <option>Deputado Estadual</option>
      <option>Governador</option>
      <option>Prefeito</option>
      <option>Vereador</option>
    </select>
  </div> -->
  <div class="col-12">
  </div>
  <div class="col-12">
    <button type="submit" class="btn btn-primary">Editar</button>
  </div>
</form>
</div>
</template>

<style>
.input-box{
    margin: 0 auto;
    margin-top: 180px;
    width: 50%;
}

</style>