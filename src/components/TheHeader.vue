<template>
  <header class="py-6 lg:pt-6 lg:pb-14 relative z-20 xs:pb-2">


    <div class="float-right mr-8 -mt-4">
      <button @click="toggleMobileMenu" class="lg:hidden focus:outline-none">
        <i v-if="!isMobileMenuOpen" class="ri-menu-line text-2xl"></i>
        <i v-else class="ri-close-line text-2xl"></i>
      </button>
    </div>

    <div
      class="container mx-auto lg:relative flex flex-col lg:flex-row lg:justify-between gap-y-4 lg:gap-y-8">

      <!-- logo -->
      <div class="flex lg:justify-normal float-left -mt-6 lg:mt-0">
        <router-link to="/">
          <img src="../assets/Logo/logo.jpg" alt="Logo" class="logo h-18 xs:w-20 lg:w-20">
        </router-link>
      </div>

      <div class="flex flex-col gap-y-4 lg:flex-row lg:gap-x-10 lg:gap-y-8 xs:hidden lg:flex">

        <div class="flex flex-col gap-y-4 lg:flex-row lg:gap-x-10 lg:gap-y-8">

          <div class="flex justify-center items-center gap-x-2 lg:justify-normal">
            <i class="ri-map-pin-2-fill text-lg text-gray-600"></i>
            <div class="font-semibold">
              El Gazira- Sudan
            </div>
          </div>

          <div class="flex justify-center items-center gap-x-2 lg:justify-normal">
            <i class="ri-phone-line text-xl text-gray-600"></i>
            <div class="font-semibold">
              +249 116142119
            </div>
          </div>

          <div class="flex justify-center items-center gap-x-2 lg:justify-normal">
            <router-link to="/contact">
              <button class="btn btn-sm btn-outline w-[248px] lg:w-auto mx-auto lg:mx-0">
                contact now
              </button>
            </router-link>
          </div>
        </div>


        <!-- Desktop Nav -->
        <nav
          class="bg-white absolute w-full left-0 -bottom-[86px] shadow-custom1 h-16 rounded-[10px] hidden lg:flex lg:items-center lg:justify-between lg:px-[50px]">
          <!-- list -->
          <ul class="flex gap-x-4">
            <li><a href="#" class="font-semibold border-r pr-4 hover:text-info transition-all duration-300"> <router-link
                  to="/">Home</router-link></a></li>
            <li><a href="#" class="font-semibold border-r pr-4 hover:text-info transition-all duration-300"> <router-link
                  to="/about">About</router-link></a></li>
            <li><a href="#" class="font-semibold border-r pr-4 hover:text-info transition-all duration-300"> <router-link
                  to="/services">Services</router-link></a></li>
            <li><a href="#" class="font-semibold border-r pr-4 hover:text-info transition-all duration-300"> <router-link
                  to="/articles">Articles</router-link></a></li>
            <li><a href="#" class="font-semibold hover:text-info transition-all duration-300"><router-link
                  to="/contact">Contact</router-link></a></li>
          </ul>
        </nav>

      </div>
    </div>

    <!-- Mobile Menu -->
    <!-- <div v-if="isMobileMenuOpen" class="absolute lg:hidden mt-6 text-center justify-center bg-white w-full"> -->

    <transition name="menu">
      <div v-if="isMobileMenuOpen" class="menu absolute lg:hidden text-center justify-center bg-white w-full">




        <router-link to="/" class="block py-2 hover:text-info" @click="toggleMobileMenu">Home</router-link>
        <router-link to="/about" class="block py-2 hover:text-info" @click="toggleMobileMenu">About</router-link>
        <router-link to="/services" class="block py-2 hover:text-info" @click="toggleMobileMenu">Services</router-link>
        <router-link to="/articles" class="block py-2 hover:text-info" @click="toggleMobileMenu">Articles</router-link>
        <router-link to="/contact" class="block py-2 hover:text-info" @click="toggleMobileMenu">Contact</router-link>

        <div class="flex justify-center items-center gap-x-2 lg:justify-normal mt-4 mb-4">
          <router-link to="/contact">
            <button class="btn btn-sm btn-outline lg:w-auto mx-auto lg:mx-0">
              contact now
            </button>
          </router-link>
        </div>
      </div>
    </transition>





  </header>
</template>

<script>
export default {
  data() {
    return {
      isMobileMenuOpen: false,
    };
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    },
  },
};
</script>


<style scoped>

@media screen and (min-width: 300px) and (max-width: 323px) {
  .logo {
    margin-top: -14px;
  }
}

@media screen and (min-width: 250px) and (max-width: 299px) {
  .logo {
    margin-top: -14px;
  }
}

</style>
