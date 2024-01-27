<template>
  <div class="home page">

    <div class="hero xx:py-32 md:py-40 sm:py-48 sm:px-6 lg:px-8 text-center text-white">
      <div class="hero__title container mx-auto">
        <h1 class="pb-4 text-2xl font-bold md:text-3xl text-white font-Futura">Explore the Latest in Technology</h1>
        <span class="font-semibold text-center">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet totam
          delectus hic qui corporis!</span>
      </div>
    </div>



    <!-- About Section -->

    <section class="about_section mb-20">
      <div class="container mx-auto -mt-32 max-w-screen-xl">
        <div class="about sm:w-full sm:mx-0 grid grid-cols-1 md:grid-cols-2 bg-white rounded-xl relative z-20 shadow-md">
          <div>
            <img src="../assets/blog/blog2.webp" alt="About Us Image"
              class="img object-cover h-full md:rounded-l-xl xs:rounded-t-xl md:rounded-r-none">
          </div>
          <div class="mx-3 space-y-2 lg:space-y-6 lg:py-6 md:space-x-2 lg:mt-4 py-4">
            <span class="font-semibold md:ml-2">About Us</span>
            <h4 class="font-bold sm:text-md md:text-xl lg:text-2xl">Empowering the Future Through Technology</h4>
            <p class="mt-4 md:text-md">Discover the story behind our technological journey. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Sed quis
              eros at lacus feugiat hendrerit sed ut tortor.</p>

            <div class="grid sm:grid-cols-2 grid-cols-1">
              <div class="xs:mx-auto sm:mx-0 xs:mt-4 sm:mt-0">
                <img alt="profile" class="w-12 h-12 border rounded-full sm:mt-3" src="../assets/testimonial/pic-1.png">
              </div>
              <div class="xs:mt-2 sm:mt-6 xs:text-center">
                <a class=" hover:opacity-80 font-medium">
                  <router-link to="/about">
                    Our Story
                    <i class="ri-arrow-right-line"></i>
                  </router-link>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>



    <!-- Services Section -->

    <section>

      <div class="bgImage xl:pt-[70px] h-[368px] flex items-center xl:items-start -z-10">
        <div class="container mx-auto">
          <div class="services__top flex items-center flex-col xl:flex-row xl:mb-[60px]">
            <h2 class="text-white h2 flex-1 mb-4 xl:mb-0 text-center xl:text-left">Our best services for your solution
            </h2>
            <p class="text-white flex-1 text-center xl:text-left max-w-2xl xl:max-w-none font-semibold">Lorem ipsum, dolor
              sit amet consectetur adipisicing elit. Temporibus magnam quia atque totam ipsa quisquam voluptates delectus
              vero. Sit, reiciendis.</p>
          </div>
        </div>
      </div>


      <!-- grid container -->
      <div class="container mx-auto mt-8 xl:-mt-[144px] max-w-screen-xl">
        <!-- grid -->
        <div class="grid xl:grid-cols-4 md:grid-cols-2 xs:grid-cols-1 gap-5 max-w-screen-xl">

          <!-- grid item one -->
          <div
            class="services__item bg-white p-[30px] rounded-2xl shadow-custom2 min-h-[200px] flex flex-col items-center text-center">
            <!-- grid item icon -->
            <div class="mb-[13px]">
              <i class="ri-share-box-line text-3xl text-secondary"></i>
            </div>
            <!-- grid item title -->
            <h3 class="h3 mb-[10px]">Social Content</h3>
            <!-- grid item description -->
            <p class="font-light leading-normal max-w-[300px]">
              Lorem ipsum dolor sit, consectetur adipisicing elit.
            </p>
          </div>

          <!-- grid item tow -->
          <div
            class="services__item bg-white p-[30px] rounded-2xl shadow-custom2 min-h-[200px] flex flex-col items-center text-center">
            <!-- grid item icon -->
            <div class="mb-[15px]">
              <i class="ri-megaphone-line text-3xl text-secondary"></i>
            </div>
            <!-- grid item title -->
            <h3 class="h3 mb-[10px]">Creative ads</h3>
            <!-- grid item description -->
            <p class="font-light leading-normal max-w-[300px]">
              Lorem ipsum dolor sit, consectetur adipisicing elit.
            </p>
          </div>

          <!-- grid item three -->
          <div
            class="services__item bg-white p-[30px] rounded-2xl shadow-custom2 min-h-[250px] flex flex-col items-center text-center">
            <!-- grid item icon -->
            <div class="mb-[15px]">
              <i class="ri-shield-user-line text-3xl text-secondary"></i>
            </div>
            <!-- grid item title -->
            <h3 class="h3 mb-[10px]">Brand Identity</h3>
            <!-- grid item description -->
            <p class="font-light leading-normal max-w-[300px]">
              Lorem ipsum dolor sit, consectetur adipisicing elit.
            </p>
          </div>


          <!-- grid item four -->
          <div
            class="services__item bg-white p-[30px] rounded-2xl shadow-custom2 min-h-[200px] flex flex-col items-center text-center">
            <!-- grid item icon -->
            <div class="mb-[15px]">
              <i class="ri-bar-chart-fill text-3xl text-secondary"></i>
            </div>
            <!-- grid item title -->
            <h3 class="h3 mb-[10px]">Marketing</h3>
            <!-- grid item description -->
            <p class="font-light leading-normal max-w-[300px]">
              Lorem ipsum dolor sit, consectetur adipisicing elit.
            </p>
          </div>

        </div>
      </div>


    </section>


    <!-- Articles Section -->

    <section class="mb-16 mt-20">

      <div class="articles_section container mx-auto mb-20 max-w-screen-xl">
        <div class="article_title space-y-4 text-center mb-12">
          <h2 class="text-4xl font-bold">Technology Articles</h2>
          <p class="text-lg font-semibold">Stay informed with our latest technology articles and explore the cutting-edge
            innovations.</p>
        </div>
        <div class="title_popular_articles mb-4">
          <h2 class="text-xl mt-2 mb-2 font-semibold">Popular Tech Articles</h2>
          <p class=" text-sm">Explore the latest and most popular articles in the world of technology.</p>
        </div>

        <div class="popular_articles grid grid-cols-1 md:grid-cols-2 gap-5">
          <div v-for="photo in photos" :key="photo.id">
            <div
              class="relative w-full flex items-end justify-start text-left bg-cover bg-center rounded md:h-[400px] xs:h-[350px]"
              :style="{ 'background-image': 'url(' + photo.url + ')' }">
              <div
                class="absolute top-0 mt-20 right-0 rounded bottom-0 left-0 bg-gradient-to-b from-transparent to-gray-900">
              </div>
              <div class="absolute top-0 right-0 left-0 mx-5 mt-2 flex justify-between items-center">
                <span
                  class="text-xs bg-primary rounded-xl text-white px-5 py-2 uppercase hover:bg-white hover:text-indigo-600 transition ease-in-out duration-500">Tech
                  News</span>

              </div>

              <main class="p-5 z-10 space-y-6 w-full">
                <h4 class="text-white font-semibold text-lg">
                  <router-link :to="{
                    name: 'ArticleDetails',
                    params: { articleId: photo.id },
                  }">
                    {{ photo.title }}
                  </router-link>
                </h4>

                <div class="flex justify-between px-2">
                  <div>
                    <img alt="profile" class="w-12 h-12 border rounded-full" src="../assets/testimonial/pic-1.png">
                  </div>
                  <div class="mt-2">
                    <span class="text-white text-sm">2.1K views</span>
                  </div>
                </div>
              </main>

            </div>

          </div>
        </div>

      </div>


      <div class="container mx-auto max-w-screen-xl">

        <div class="title-all-articles mb-4">
          <h2 class="text-xl mt-2 mb-2 font-semibold">All Tech Articles</h2>
          <p class="font-semibold text-sm">Discover a wide range of articles covering various aspects of technology and
            innovation.</p>
        </div>

        <div class="all-articles grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

          <div v-for="photo in Allphotos" :key="photo.id">
            <div
              class="relative w-full flex items-end justify-start text-left bg-cover bg-center rounded md:h-[400px] xs:h-[350px]"
              :style="{ 'background-image': 'url(' + photo.url + ')' }">
              <div
                class="absolute rounded top-0 mt-20 right-0 bottom-0 left-0 bg-gradient-to-b from-transparent to-gray-900">
              </div>
              <div class="absolute top-0 right-0 left-0 mx-5 mt-2 flex justify-between items-center">
                <a href="#"
                  class="text-xs bg-primary rounded-xl text-white px-5 py-2 uppercase hover:bg-white hover:text-indigo-600 transition ease-in-out duration-500">Tech
                  Trends</a>

              </div>

              <main class="p-5 z-10 space-y-4">
                <h4 class="text-white font-semibold text-lg">
                  <router-link :to="{
                    name: 'ArticleDetails',
                    params: { articleId: photo.id },
                  }">
                    {{ photo.title }}
                  </router-link>
                </h4>

                <p class="text-white">Explore the technological landscape with Dr. Mohamed</p>

                <div class="flex justify-between">
                  <div>
                    <img alt="" class="w-12 h-12 border rounded-full" src="../assets/testimonial/pic-1.png">
                  </div>
                  <div class="mt-4">
                    <span class="text-white text-sm">1k views</span>
                  </div>
                </div>
              </main>

            </div>


          </div>

        </div>

        <div class="all-articles-btn text-center">
          <button type="button"
            class="inline-block rounded px-6 pt-2.5 pb-2 text-xs font-medium uppercase bg-primary text-white hover:opacity-80"
            data-te-ripple-init data-te-ripple-color="light">
            <router-link to="/articles">
              See All Tech Articles
            </router-link>
          </button>
        </div>
      </div>

    </section>


  </div>
</template>
  
<script scoped>
import axios from "axios";
import ScrollReveal from 'scrollreveal';
export default {

  data() {
    return {
      photos: [],
      Allphotos: [],
    };
  },

  mounted() {
    const sr = ScrollReveal({
      origin: 'bottom',
      duration: 2000,
      distance: '50px'
    });

    sr.reveal('.hero__title', { origin: 'top' });
    sr.reveal('.about_section', { origin: 'right' });
    sr.reveal('.services_section', { origin: 'left' });
    sr.reveal('.article_title', { origin: 'top' });
    sr.reveal('.title_popular_articles', { origin: 'left' });
    sr.reveal('.popular_articles', { origin: 'right' });
    sr.reveal('.title-all-articles', { origin: 'top' });
    sr.reveal('.all-articles', { origin: 'right' });
    sr.reveal('.all-articles-btn ', { origin: 'buttom' });

    this.getArticles();
    this.getAllArticles()

  },

  methods: {
    getArticles() {
      axios
        .get("https://jsonplaceholder.typicode.com/photos?_limit=2")
        .then((response) => {
          this.photos = response.data;
        })
        .catch((error) => {
          this.error = "Netowrk Error go back to ";
        });
    },

    getAllArticles() {
      axios
        .get("https://jsonplaceholder.typicode.com/photos?_limit=3")
        .then((response) => {
          this.Allphotos = response.data;
        })
        .catch((error) => {
          this.error = "Netowrk Error go back to ";
        });
    },
  },
}
</script>
  
<style scoped>
.hero {
  background-image: url('../assets/articles/1.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 550px;
  clip-path: polygon(0% 0%, 100% 0%, 100% 80%, 50% 100%, 0% 80%);
}

.bgImage {
  position: relative;
  overflow: hidden;
  background-image: linear-gradient(rgba(82, 77, 10, 0.8), rgba(41, 19, 5, 0.8)), url('../assets/services/5.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

</style>