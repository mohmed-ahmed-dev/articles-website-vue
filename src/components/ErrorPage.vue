<template>
   <main class="h-64 w-full flex flex-col justify-center items-center mt-8 mb-8">
      <h1 class="text-9xl font-extrabold tracking-widest">404</h1>
      <div class="bg-cocoa2 px-2 text-sm rounded rotate-12 absolute text-white">
        Page Not Found
      </div>
      <button class="mt-5">
          <a
            class="relative inline-block text-sm font-medium text-white group active:text-orange-500 focus:outline-none focus:ring"
          >
            <span
              class="absolute inset-0 transition-transform translate-x-0.5 translate-y-0.5 bg-[#64511c]"
            ></span>
    
            <span class="relative block px-8 py-3 bg-cocoa2 border border-current text-white">
              <router-link to="/">Go Home</router-link>
            </span>
          </a>
        </button>
    </main> 
</template>

<script>
export default {
   name: 'ErrorPage'
}
</script>

<style>

</style>