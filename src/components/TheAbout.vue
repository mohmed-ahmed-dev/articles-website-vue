<template>
    <div class="about md:py-32 xs:h-[500px] sm:h-[400px] py-24 mb-24">
        <div class="container mx-auto flex flex-col items-center">
            <h1 class="about_title pb-4 text-2xl font-bold md:text-3xl text-white">All About Us</h1>
            <p class="about_desc font-semibold text-center sm:w-[470px] md:w-[650px] text-white">Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Illum harum neque in ea totam cum ab error ut veritatis voluptatibus officia, distinctio repellat? Vel
                perferendis autem incidunt fugiat veritatis vitae, velit quis ducimus corporis pariatur deserunt repudiandae
                officia animi. Natus?</p>
        </div>
    </div>

    <div class="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-24 max-w-screen-xl">
        <div class="about_img order-1">
            <img src="../assets/blog/blog1.webp" alt="" class="rounded mb-4 md:mb-0 w-full md:h-auto">
        </div>
        <div class="about_story flex flex-col space-y-4 order-1 md:order-2">
            <h3 class="text-2xl font-bold">Our Story</h3>
            <p class="font-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi totam minima voluptatum nihil dolor atque
                aliquid enim, quo magnam, vero eius nemo ex corporis quod
                magni laboriosam voluptas harum illo explicabo. aliquid enim doloremque veniam ut quia delectus voluptatem, Odio, numquam quod?</p>
            <p class="font-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi totam minima voluptatum nihil dolor atque
                enim doloremque veniam ut quia delectus voluptatem, quo magnam, vero eius nemo ex corporis quod
                magni laboriosam voluptas harum illo explicabo. Odio, numquam quod?</p>
        </div>
    </div>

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

    sr.reveal('.about_title', { origin: 'right' });
    sr.reveal('.about_desc', { origin: 'left' });  
    sr.reveal('.about_img', { origin: 'left' });
    sr.reveal('.about_story', { origin: 'right' }); 
  }
}
  </script>

<style scoped>
.about {
    background-image: url('../assets/articles/1.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}


</style>