<script setup lang="ts">
import { reactive, provide } from "vue";
import axios from "axios";

import FormSearch from "../components/FormSearch.vue";
import UserTable from "../components/UserTable.vue";
import Paginator from "primevue/paginator";
// Tạo reactive state chung
const userContext = reactive({
  filter: { username: "", email: "", gender: "" },
  users: [] as any[],
  loading: false,
  error: "",
  page: 1,
  pageSize: 5,
  total: 0,
  async fetchUsers() {
    userContext.loading = true;
    userContext.error = "";
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      let data = res.data.map((u: any, idx: number) => ({
        id: u.id,
        username: u.username,
        email: u.email,
        gender: idx % 2 === 0 ? "Male" : "Female",
        age: 20 + idx,
      }));

      // Apply filter
      if (userContext.filter.username) {
        data = data.filter((u: { username: string }) =>
          u.username
            .toLowerCase()
            .includes(userContext.filter.username.toLowerCase())
        );
      }
      if (userContext.filter.email) {
        data = data.filter((u: { email: string }) =>
          u.email.toLowerCase().includes(userContext.filter.email.toLowerCase())
        );
      }
      if (userContext.filter.gender) {
        data = data.filter(
          (u: { gender: string }) => u.gender === userContext.filter.gender
        );
      }

      userContext.total = data.length;
      userContext.users = data.slice(
        (userContext.page - 1) * userContext.pageSize,
        userContext.page * userContext.pageSize
      );
    } catch (err: any) {
      userContext.error = err.message;
    } finally {
      userContext.loading = false;
    }
  },
});

// Provide context cho các component con
provide("userContext", userContext);

// Fetch lần đầu
userContext.fetchUsers();

// ✅ Hàm đổi trang của PrimeVue
const onPageChange = (event: any) => {
  userContext.page = event.page + 1;
  userContext.pageSize = event.rows;
  userContext.fetchUsers();
};
</script>

<template>
  <div class="app p-4">
    <!-- Nút đổi theme -->

    <!-- Form search -->
    <FormSearch />

    <!-- Bảng user -->
    <UserTable />

    <!-- PrimeVue Paginator -->
    <Paginator
      :rows="userContext.pageSize"
      :totalRecords="userContext.total"
      :first="(userContext.page - 1) * userContext.pageSize"
      @page="onPageChange"
    />
  </div>
</template>
