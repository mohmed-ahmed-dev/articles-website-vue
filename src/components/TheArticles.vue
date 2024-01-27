<template>
  <div class="container max-w-screen-xl mx-auto sm:p-10 md:p-16">
    
    <div class="container mx-auto mt-12 px-4 lg:px-8 mb-12">
      <div class="articles_title space-y-4 text-center">
        <h2 class="text-4xl font-bold">Technology Articles</h2>
        <p class="text-lg">
          Stay informed with our latest technology articles and explore the
          cutting-edge innovations.
        </p>
      </div>
    </div>



    <div v-if="error">
      <main class="h-64 w-full flex flex-col justify-center items-center">
        <h1 class="text-9xl font-extrabold tracking-widest">404</h1>
        <div
          class="absolute bg-cocoa2 px-2 text-sm rounded rotate-12 text-white"
        >
          Page Not Found
        </div>
        <button class="mt-5">
          <a
            class="relative inline-block text-sm font-medium text-white group active:text-orange-500 focus:outline-none focus:ring"
          >
            <span
              class="absolute inset-0 transition-transform translate-x-0.5 translate-y-0.5 bg-[#64511c]"
            ></span>

            <span
              class="relative block px-8 py-3 bg-cocoa2 border border-current text-white"
            >
              <router-link to="/">Go Home</router-link>
            </span>
          </a>
        </button>
      </main>
    </div>

    <div class="articles_section grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" v-else>
      <div v-for="photo in photos" :key="photo.id">
        <div
          class="image relative w-full flex items-end justify-start text-left bg-cover bg-center md:h-[400px] xs:h-[350px] rounded-xl"
          :style="{ 'background-image': 'url(' + photo.url + ')' }"
        >
          <div
            class="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-b from-transparent to-gray-900 rounded-xl"
          ></div>
          <main class="p-5 z-10">
            <a
              class="text-lg tracking-tight font-medium leading-7 font-regular text-white hover:underline"
            >
              <router-link
                :to="{
                  name: 'ArticleDetails',
                  params: { articleId: photo.id },
                }"
              >
                {{ photo.title }}
              </router-link>
            </a>
          </main>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import ScrollReveal from 'scrollreveal';
export default {
  data() {
    return {
      photos: [],
      error: "",
    };
  },
  mounted() {
    const sr = ScrollReveal({
      origin: 'bottom',
      duration: 3000,
      distance: '50px'      
    });
    

    sr.reveal('.articles_title', { origin: 'buttom' });  
    sr.reveal('.articles_section', { origin: 'top' });

    this.getArticles()
  },

  methods: {
    getArticles() {
      axios
        .get("https://jsonplaceholder.typicode.com/photos?_limit=8")
        .then((response) => {
          this.photos = response.data;
        })
        .catch((error) => {
          this.error = "Netowrk Error go back to ";
        });
    },
  },
};
</script>

<style scoped>
</style>
