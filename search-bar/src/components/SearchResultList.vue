<template>

<!-- Results container -->
<div class="results">

  <!-- Loop through results -->
  <div
    v-for="(item,index) in results"
    :key="index"
    class="result-card"
  >

  <!-- Clickable header -->
  <div
    class="result-header"
    @click="toggle(index)"
  >

    <!-- Title -->
    <h3>{{ item.title }}</h3>

    <!-- Arrow indicator -->
    <span>
      {{ activeIndex === index ? "▲" : "▼" }}
    </span>

  </div>

  <!-- Expandable content -->
  <div
    v-if="activeIndex === index"
    class="result-body"
  >

    <!-- Show description safely -->
    <p>
      {{ item.description || item.body || item.content || "No description available" }}
    </p>

  </div>

  </div>

</div>

</template>

<script>

export default{

  // Receive search results from parent component
  props:["results"],

  data(){
    return{

      // Tracks which card is expanded
      activeIndex:null

    }
  },

  methods:{

    // Toggle expand/collapse
    toggle(index){

      if(this.activeIndex === index){
        this.activeIndex = null
      }

      else{
        this.activeIndex = index
      }

    }

  }

}

</script>

<style>

.results{
  width:100%;
  margin-top:20px;
}

.result-card{
  border:1px solid #e0e0e0;
  border-radius:10px;
  margin-bottom:12px;
  overflow:hidden;
  box-shadow:0 2px 8px rgba(0,0,0,0.05);
}

.result-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:15px;
  cursor:pointer;
  background:#f7f9fc;
}

.result-header:hover{
  background:#eef3ff;
}

.result-header h3{
  margin:0;
}

.result-body{
  padding:15px;
  border-top:1px solid #eee;
  line-height:1.6;
}

</style>