<template>
  <table class="user-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Username</th>
        <th>Email</th>
        <th>Gender</th>
        <th>Age</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in context.users" :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.username }}</td>
        <td>{{ user.email }}</td>
        <td>{{ user.gender }}</td>
        <td>{{ user.age }}</td>
      </tr>
    </tbody>
  </table>

  <div v-if="context.loading">Loading...</div>
  <div v-if="context.error" class="error">{{ context.error }}</div>
</template>

<script setup lang="ts">
import { inject } from "vue";
const context = inject<any>("userContext");
</script>

<style scoped>
@import "../assets/user-table.css";
</style>
