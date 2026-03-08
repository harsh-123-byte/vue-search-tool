<template>
<div class="container">
<h1>Search Tool</h1>

<!--SearchBar component search event receive karenge-->

<SearchBar @search="handleSearch"/>

<!--Agar data load ho raha hai to loader dikhao-->
<Loader v-if="loading"/>

<!--results available hone par list dikhao-->
<SearchResultList
v-if="!loading"
:results="results"
/>
</div>
</template>
<script>

import SearchBar from "./components/SearchBar.vue"
import SearchResultList from "./components/SearchResultList.vue"
import Loader from "./components/Loader.vue"

import { fetchResults } from "./services/api"

export default {

components:{
SearchBar,
SearchResultList,
Loader
},

data(){
return{
results:[], // search results store
loading:false // loader control,initially show nhi hoga.
}
},

methods:{

async handleSearch(query){

/*agar input empty haito results clear kar do*/

if(!query){

this.results=[]
return
}

/*Agar query aayi hai to loader show kardo*/

this.loading=true

/*API call*/

this.results = await fetchResults(query)

/*loader hide---> As we get the result then hide the loader component*/
this.loading=false
}
}
}

</script>

<style>

body{
margin:0;
font-family: Arial, Helvetica, sans-serif;
background: linear-gradient(135deg,#6ca849,#324f75);
min-height:100vh;
display:flex;
justify-content:center;
align-items:flex-start;
padding-top:80px;
}

.container{
max-width:900px;
width:100%;
background:rgb(145, 164, 176);
margin:auto;
padding:20px;
border-radius:12px;
box-shadow:0 12px 30px rgba(0,0,0,0.12);
transition: all 0.3s ease;
overflow: hidden;
}

.container:hover{
transform: translateY(-2px);
box-shadow:0 18px 40px rgba(0,0,0,0.18);
}

.container h1{
text-align:center;
margin-bottom:25px;
font-size:32px;
letter-spacing:1px;
}

/* Mobile responsiveness */
@media (max-width:768px){

  .container{
    padding:15px;
  }

}

@media (max-width:480px){

  .container{
    padding:10px;
  }

}


</style>