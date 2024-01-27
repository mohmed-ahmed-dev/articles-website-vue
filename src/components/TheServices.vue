<template>
  <section class="mb-12 overflow-hidden">
    <div
      class="hero relative overflow-hidden bg-cover bg-no-repeat bg-[50%] h-[550px]">
      <div
        class="absolute top-0 right-0 bottom-0 left-0 h-full w-full overflow-hidden bg-fixed bg-[hsla(0,0%,0%,0.50)]">
        <div class="flex h-full items-center justify-center">
          <div class="services_title text-center text-white">
              <span class="border-l-2 uppercase tracking-[3px] text-[11px] border-red-500 border-solid px-2">What We
                OFFERS.</span>
              <h2 class="text-2xl lg:text-4xl font-bold text-white mt-4">Our Services</h2>
          </div>
        </div>
      </div>
    </div>
  

  
  </section>
  
<section class="mb-16">
    <div class="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 bg-white rounded-xl relative z-20 m-6 p-8 -mt-40 max-w-screen-xl">
      <div class="services_title">   
        <p class="border-l-2 uppercase tracking-[3px] text-[11px] border-red-500 border-solid px-2">Our Services</p>
        <h2 class="text-2xl lg:text-4xl xs:text-xl font-bold mt-4">Take Busniss Services From Our Experiend Stuff</h2>
      </div>
      <div class="services_desc md:col-span-2">
            <p class="mt-4 md:text-md">Discover the story behind our technological journey. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed quis
                eros at lacus feugiat hendrerit sed ut tortor. Lorem ipsum dolor sit amet consectetur, adipisicing elit.  eros at lacus feugiat hendrerit sed ut tortor.</p>
                <p class="mt-4 md:text-md">Discover the story behind our technological journey. Lorem ipsum dolor sit amet, adipiscing elit. Sed quis  eros at lacus feugiat hendrerit sed ut tortor.
                 </p>
      </div>
    </div>
</section>

<section class="services-details py-20">
  <div class="container mx-auto max-w-screen-xl">
    <h2 class="text-4xl font-bold text-center mb-10">Our Services</h2>
    <div class="grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

      <div class="service-card p-8 rounded-lg shadow-md hover:shadow-lg-2 min-h-[250px] flex flex-col items-center text-center">

        <div class="mb-[15px]">
          <i class="ri-ball-pen-line text-4xl mx-auto"></i>
    </div>

    <h3 class="h3 mb-[10px]">Writing Tips</h3>
      
        <p class="text-gray-600">Enhance your writing skills with our expert tips and advice on crafting engaging content.</p>

      </div>

      <div class="service-card p-8 rounded-lg shadow-md hover:shadow-lg-2 min-h-[250px] flex flex-col items-center text-center">

        <div class="mb-[15px]">
         <i class="ri-shield-user-line text-4xl"></i>
        </div>

         <h3 class="h3 mb-[10px]">Business Insights</h3>
      
         <p class="text-gray-600">Stay updated on the latest business trends and insights through our informative articles.</p>

        </div>

      <div class="service-card p-8 rounded-lg shadow-md hover:shadow-lg-2 min-h-[250px] flex flex-col items-center text-center">

        <div class="mb-[15px]">
          <i class="ri-bar-chart-grouped-line text-4xl mx-auto"></i>
    </div>

    <h3 class="h3 mb-[10px]">Digital Security</h3>
      
    <p class="text-gray-600">Explore articles covering digital security measures and best practices to protect your online presence.</p>

      </div>

    </div>
  <div class="text-center">
    <a href="#" class="mt-8 inline-block px-6 py-3 text-white bg-secondary rounded-md hover:bg-info shadow-md">Let's Talk</a>
  </div>
  </div>
</section>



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
    
    
    sr.reveal('.services_title', { origin: 'left' });
    sr.reveal('.services_desc', { origin: 'right' });  
    sr.reveal('.services-details', { origin: 'right' });  
  }
}
  </script>

<style>
.hero {
  background-image: url('../assets/articles/9.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 450px;
}



</style>