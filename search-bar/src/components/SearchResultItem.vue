<template>

<!--
Single search result card
User click karega to extra information expand hogi
-->

<div class="result-card" @click="toggleExpand">

    <!-- Title of result -->
    <h3 class="title">
        {{ item.title }}
    </h3>

    <!-- Short preview text -->
    <p class="snippet">
        {{ item.snippet }}
    </p>

    <!-- Vue transition animation -->
    <transition name="slide">

        <!--
        v-if ensure karta hai ki description tabhi show ho
        jab expanded true ho
        -->

        <div v-if="expanded" class="details">

            <p class="description">
                {{ item.description }}
            </p>

        </div>

    </transition>

</div>

</template>


<script>

export default {

    /*
    props:
    parent component se result object receive hoga
    */

    props: {
        item: {
            type: Object,
            required: true
        }
    },

    data() {
        return {

            // track karta hai ki card expand hua hai ya nahi
            expanded: false

        }
    },

    methods: {

        /*
        user click karega to expanded state toggle hogi
        */

        toggleExpand() {
            this.expanded = !this.expanded
        }

    }

}

</script>


<style scoped>

/* result card */

.result-card{

border:1px solid #e5e5e5;

padding:18px;

margin-top:15px;

border-radius:10px;

cursor:pointer;

transition:all 0.25s ease;

background:white;

}

.result-card:hover{

transform:translateY(-3px);

box-shadow:0 8px 20px rgba(0,0,0,0.12);

}

.title{

margin:0;

font-size:18px;

}

.snippet{

color:#666;

margin-top:5px;

}

.details{

margin-top:12px;

padding-top:10px;

border-top:1px solid #eee;

}

</style>