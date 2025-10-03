<template>
  <div class="hello">
    <h2>Hello Vue 3 Async Component!</h2>
    <p>This component is loaded lazily.</p>
  </div>
</template>

<script setup lang="ts">
// Không cần props hay emits trong ví dụ đơn giản này
</script>

<style scoped>
.hello {
  padding: 20px;
  margin-top: 10px;
  border: 1px solid #1976d2;
  border-radius: 8px;
  background-color: #e3f2fd;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.hello h2 {
  color: #1976d2;
  margin-bottom: 8px;
}

.hello p {
  color: #333;
}
</style>
