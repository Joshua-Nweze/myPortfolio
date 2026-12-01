<template>
  <ul class="chips">
    <li v-for="item in items" :key="item">{{ item }}</li>
  </ul>
</template>

<script setup>
defineProps({ items: { type: Array, required: true } })
</script>
