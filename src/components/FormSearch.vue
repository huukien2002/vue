<script setup lang="ts">
import { inject } from "vue";

// PrimeVue components
import InputText from "primevue/inputtext";
import Button from "primevue/button";
import FloatLabel from "primevue/floatlabel";
import Select from "primevue/select";

const context = inject<any>("userContext");

const onSearch = () => {
  context.page = 1;
  context.fetchUsers();
};

const onReset = () => {
  context.filter = { username: "", email: "", gender: "" };
  context.page = 1;
  context.fetchUsers();
};

// Dropdown options
const genders = [
  { label: "All", value: "" },
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
];
</script>

<template>
  <div
    class="flex flex-wrap gap-3 items-center p-4 py-7 bg-white border border-gray-200 rounded-lg shadow-sm"
  >
    <!-- Username -->
    <FloatLabel>
      <InputText
        id="username"
        v-model="context.filter.username"
        class="w-48 !bg-white"
      />
      <label for="username">Username</label>
    </FloatLabel>

    <!-- Email -->
    <FloatLabel>
      <InputText
        v-model="context.filter.email"
        id="email"
        class="w-56 !bg-white"
      />
      <label for="email">Email</label>
    </FloatLabel>

    <!-- Gender -->
    <Select
      v-model="context.filter.gender"
      :options="genders"
      optionLabel="label"
      optionValue="value"
      placeholder="Gender"
      class="w-40 !bg-white"
      :pt="{
        panel: { class: 'bg-white text-black shadow-md' },
        item: { class: 'hover:bg-gray-100' },
      }"
    />

    <!-- Search button -->
    <Button
      label="Search"
      icon="pi pi-search"
      @click="onSearch"
      class="p-button-sm"
    />

    <!-- Reset button -->
    <Button
      label="Reset"
      icon="pi pi-refresh"
      @click="onReset"
      class="p-button-sm"
    />
  </div>
</template>
