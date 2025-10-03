<script setup>
import { ref } from 'vue';
// declarando variaveis reativas
let nome = ref('');
let partido = ref('');
let numeroCandidato = ref('');
let anoCandidatura = ref('');
let tipoCandidatura = ref('');


async function enviar(){
  try{
    let request = await fetch('http://127.0.0.1:8000/api/user/store', { //rota para onde os dados do input serão enviados
    method: 'POST', //metodo para enviar dados
    headers: {'Content-Type': 'application/json'}, //content type
    body: JSON.stringify({
       /*nome que está na tabela |*/nome: nome.value, //nome que está no input
       /*nome que está na tabela |*/partido: partido.value, //nome que está no input
       /*nome que está na tabela |*/numero_candidato: numeroCandidato.value, //nome que está no input
       /*nome que está na tabela |*/ano_candidatura: anoCandidatura.value, //nome que está no input
       /*nome que está na tabela |*/tipo_candidatura: tipoCandidatura.value //nome que está no input
  
    })
    
  })

  let response = await request.json()
  console.log(response)
  window.location.href = 'http://localhost:5173/cadastros';
  }catch{
    console.error('erro ao enviar dados', error)
  }

}
</script>

<template>
 
<div class="input-box" >
    <h3>Cadastrar Candidato</h3>
    <form class="row g-3" @submit.prevent="enviar">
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
    <button type="submit" class="btn btn-primary">Cadastrar</button>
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