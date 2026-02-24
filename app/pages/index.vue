<template>
  <div class="home-page">
    <HeroSection />
    <FeaturedGames />
    <PopularGames />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Anineplus - H5 Game Hub | Play Instantly, No Download',
})

useSeoMeta({
  ogTitle: 'Anineplus - H5 Game Hub',
  description: 'Play hundreds of HTML5 games instantly in your browser. No downloads, no installs.',
  ogDescription: 'Play hundreds of HTML5 games instantly in your browser. No downloads, no installs.',
})
</script>
