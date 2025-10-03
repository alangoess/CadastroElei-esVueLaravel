<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

 let vetor = ref([]) //variavel reativa, tem de se atualizar sempre que o usuario faz mudanças

 let carregamento = ref(true)

 onMounted(async ()=>{
    
        let request = await fetch('http://127.0.0.1:8000/api/user-cadastros'); //busca os dados do backend
        let response = await request.json() //retorna dados em json
        console.log(response) //exibe os dados retornados em json no log
        vetor.value = response; //exibe os dados gerados no array reativo

        carregamento.value = false
 });
</script>

<template>

  <div class="carregamento" v-if="carregamento">
    <img src="../complementos/loading.gif" alt="">
  </div>
 <div class="container" v-if="!carregamento">
    <div class="table-box">
    <h3>Candidatos</h3>
    <table class="table">
  <thead class="custom-thead">
    <tr>
      <th scope="col">#</th>
      <th scope="col">Nome</th>
      <th scope="col">Partido</th>
      <th scope="col">Numero</th>
      <th scope="col">Tipo</th>
      <th scope="col">Ano</th>
    </tr>
  </thead>
  <tbody >
    <tr v-for="v in vetor"> <!-- loop para exibir todos os dados que foi enviado para o vetor na letra v -->
      <th scope="row">{{ v.id }}</th> <!-- id do json que foi armazenado no vetor -->
      <td><RouterLink :to="`/cadastrado/${v.id}`">{{ v.nome }}</RouterLink></td> <!-- nome do json que foi armazenado no vetor -->
      <td>{{ v.partido }}</td> <!-- partido do json que foi armazenado no vetor -->
      <td>{{ v.numero_candidato }}</td> <!-- numero do candidato do json que foi armazenado no vetor -->
      <td>{{ v.tipo_candidatura }}</td> <!-- tipo de candidatura do json que foi armazenado no vetor -->
      <td>{{ v.ano_candidatura }}</td> <!-- ano da candidatura do json que foi armazenado no vetor -->
    </tr>
  </tbody>
</table>
 </div>
 </div>
</template>

<style>
.container{
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 70px;
    

}

table{
border: black solid 1px;
}

.custom-thead th {
  background-color: #4582ec !important; /* força a cor azul */
  color: white; /* texto branco */
}


h3{
    margin: 50px;
    text-align: center;
}

.table-box{
    width: 100%;
}
</style>