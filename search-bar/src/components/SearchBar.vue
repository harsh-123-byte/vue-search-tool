<template>

<!-- Search bar container -->
<div class="search-bar">

  <!-- Input field for user query -->
  <input
    type="text"
    v-model="query"
    placeholder="Search something..."
    @keyup.enter="search"  
  />

  <!-- Search button -->
  <button @click="search">
    Search
  </button>

</div>

</template>

<script>

export default {

  // Component local state
  data(){
    return{
      query:""   // Stores user search input
    }
  },

  methods:{

    // Emit search event to parent component
    search(){
      this.$emit("search",this.query)
    }

  }

}

</script>

<style>
/* Ensure padding width calculation me include ho */
*{
  box-sizing:border-box;
}

/* Container for search input + button */
.search-bar{
  display:flex;
  gap:10px;
  margin-bottom:20px;
  width:100%;
}

/* Search input styling */
.search-bar input{
  flex:1;
  padding:12px;
  border-radius:8px;
  border:1px solid #ccc;
  font-size:16px;
}

/* Search button styling */
.search-bar button{
  padding:12px 20px;
  border:none;
  border-radius:8px;
  background:#4f7cff;
  color:white;
  font-size:16px;
  cursor:pointer;
}

/* Button hover effect */
.search-bar button:hover{
  background:#3c63d8;
}

/* Mobile responsiveness */
@media (max-width:600px){

  .search-bar{
    flex-direction:column; /* stack input and button */
  }

  .search-bar button{
    width:100%;
  }

}

</style>