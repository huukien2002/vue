<template>
  <div class="card">
    <header><slot name="header">Default Header</slot></header>
    <main><slot>Default Main Content</slot></main>
    <footer><slot name="footer">Default Footer</slot></footer>
  </div>
</template>

<script setup lang="ts">
// không cần props hay emits nếu chỉ dùng slot
</script>

<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 15px;
  background: #f9f9f9;
}
</style>
