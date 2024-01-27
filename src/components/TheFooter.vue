<template>

    <footer class="container mx-auto divide-y px-8">
        <div class="footer-logo flex flex-col justify-between py-10 space-y-8 lg:flex-row lg:space-y-0">
            <div class="lg:w-1/4">
                <a rel="" href="#" class="flex justify-center space-x-3 lg:justify-start">
                    <div class="flex items-center justify-center">
                        <img src="../assets/Logo/logo.jpg" alt="Logo" class="h-18 xs:w-28 md:w-24 mb-[30px]">
                    </div>
                </a>
            </div>
            <div class="grid text-md md:gap-x-3 sm:gap-x-4 md:gap-y-8 xs:gap-y-10 sm:gap-y-0 md:justify-start lg:w-2/3 sm:grid-cols-2 md:grid-cols-3">
                
                <div class="space-y-3">
                    <h3 class="tracki uppercase xs:text-center sm:text-start font-semibold">Quick Links</h3>
                    <ul class="flex flex-1 flex-col gap-y-6 xs:items-center sm:items-start">
                            <li><a href="#" class="font-semibold hover:text-info transition-all duration-300"> <router-link to="/">Home</router-link></a></li>
                            <li><a href="#" class="font-semibold hover:text-info transition-all duration-300"> <router-link to="/about">About</router-link></a></li>
                            <li><a href="#" class="font-semibold hover:text-info transition-all duration-300"> <router-link to="/services">Services</router-link></a></li>
                            <li><a href="#" class="font-semibold hover:text-info transition-all duration-300"><router-link to="/articles">Articles</router-link></a></li>
                            <li><a href="#" class="font-semibold hover:text-info transition-all duration-300"><router-link to="/contact">Contact</router-link></a></li>
                    </ul>
                </div>

                <div class="space-y-3">
                    <h3 class="tracki uppercase xs:text-center sm:text-start font-semibold">Company</h3>
                    <ul class="flex flex-1 flex-col gap-y-5 xs:items-center sm:items-start">
                        <li class="font-semibold hover:text-info transition-all duration-300 cursor-pointer">
                           <a>Privacy</a>
                        </li>
                        <li class="font-semibold hover:text-info transition-all duration-300 cursor-pointer">
                            <a>Terms of Service</a>
                        </li>
                    </ul>
                </div>

                <div class="space-y-3 xs:mt-8 md:mt-0">
                    <h3 class="uppercase xs:text-center sm:text-start font-semibold">Social Media</h3>
                    <div class="flex flex-1 gap-x-2 xs:items-center xs:justify-center sm:justify-start sm:items-start">
                      
                            <a rel="" href="#">
                              <i class="ri-facebook-circle-fill text-2xl text-gray-700 hover:text-info transition-all duration-300"> </i>
                            </a>
                      
                            <a rel="" href="#">
                              <i class="ri-instagram-fill text-2xl text-gray-700 hover:text-info transition-all duration-300"> </i>
                            </a>
                      
                            <a rel="" href="#">
                                <i class="ri-twitter-fill text-2xl text-gray-700 hover:text-info transition-all duration-300"> </i>
                            </a>
                      
                            <a rel="" href="#">
                              <i class="ri-mail-send-fill text-2xl text-gray-700 hover:text-info transition-all duration-300"> </i>
                            </a>
                    </div>
                </div>
            </div>
        </div>
        <div class="py-6 text-sm text-center">© 2024 By Mohamed Ahmed. All rights reserved.</div>
    </footer>
</template>

<script scoped>
import ScrollReveal from 'scrollreveal';
export default {
    mounted() {
    const sr = ScrollReveal({
      origin: 'bottom',
      duration: 3000,
      distance: '50px'    
    });

    sr.reveal('.footer-logo', { origin: 'left' });

  }
}
  </script>

<style scoped>

</style>