<template>

  <div class="max-w-screen-lg mx-auto p-5 sm:p-10 md:p-16">

    <div v-if="error">
      <main class="h-64 w-full flex flex-col justify-center items-center">
        <h1 class="text-9xl font-extrabold tracking-widest">404</h1>
        <div
          class="absolute bg-cocoa2 px-2 text-sm rounded rotate-12 text-white"
        >
          Page Not Found
        </div>
        <router-link to="/">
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
               Go Home
            </span>
          </a>
        </button>
      </router-link>
      </main>
    </div>

    <div class="mb-10 rounded overflow-hidden flex flex-col mx-auto" v-else>
        <a href="#"
            class="article-title sm:text-xl md:text-3xl font-semibold inline-block mb-6">{{title}}</a>
  
        <div class="article-img relative">
            <a href="#">
                <img class="w-full md:h-[500px] rounded-xl xs:h-[350px]"
                    :src="url"
                    alt="wait">
            </a>
        </div>
        <p class="article-desc py-5 text-base leading-8">
            Machu Picchu is a 15th-century Inca citadel situated on a mountain ridge 2,430 metres (7,970 ft) above sea
            level. It is located in the Cusco Region, Urubamba Province, Machupicchu District in Peru, above the Sacred
            Valley, which is 80 kilometres (50 mi) northwest of Cuzco and through which the Urubamba River flows.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam dignissimos eum officia? Veritatis praesentium voluptas culpa quasi magnam dolores nihil eius pariatur totam officiis iusto, rem expedita facere sunt nulla vitae, quaerat asperiores rerum natus explicabo harum laudantium, corrupti atque dolore. Assumenda sit velit voluptates vero nam, nihil mollitia qui! Saepe perferendis soluta ratione, recusandae eius quia explicabo maiores facere iusto temporibus eaque doloremque eos suscipit necessitatibus enim asperiores, magni unde? Ipsum officia, libero deleniti corporis iusto ipsam quibusdam inventore autem fugit.
             Nostrum cumque fugiat ipsa assumenda vitae eaque nihil saepe quos magni, voluptate ipsum quae, et dolor hic soluta!
        </p>
        <div class="py-5 text-sm font-regular text-gray-900 flex">
            <span class="mr-3 flex flex-row items-center">
              <i class="ri-time-fill"></i>
                <span class="ml-1">6 mins ago</span></span>
            <a href="#" class="flex flex-row items-center">
                <i class="ri-user-fill"></i>
                <span class="ml-1">Mohamed Ahmed</span></a>
        </div>
        <hr>
  
    </div>
  
  </div>
  
  </template>
  

  <script>
  import axios from 'axios'
  import ScrollReveal from 'scrollreveal';
  export default {
    data() {
      return {
        articleId: '',
        title: '',  
        url: '',
        error: null
      };
    },
    mounted() {
    const sr = ScrollReveal({
      origin: 'bottom',
      duration: 3000,
      distance: '50px'
      });
    

    sr.reveal('.article_title', { origin: 'left' });  
    sr.reveal('.article-img', { origin: 'left' });
    sr.reveal('.article-desc', { origin: 'right' });

    this.getArticlesDetails();

  },
   
    methods: {
   async getArticlesDetails() {
     await axios.get(`https://jsonplaceholder.typicode.com/photos/${this.$route.params.articleId}`)
        .then(response => {
          this.title = response.data.title;
          this.url = response.data.url;
        })
        .catch(error => {
          console.error('Error fetching data:', error);
        });
     },
  }
}
  </script>
  
  