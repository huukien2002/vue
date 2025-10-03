<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-sm p-6 bg-white rounded-lg shadow-md">
      <h2 class="text-2xl font-bold text-center mb-6">Login</h2>

      <form @submit.prevent="onLogin" class="space-y-4">
        <!-- Username -->
        <div>
          <label class="block mb-1 font-medium">Username</label>
          <InputText
            v-model="form.username"
            placeholder="Enter username"
            class="w-full"
          />
          <p v-if="errors.username" class="text-red-500 text-sm mt-1">
            {{ errors.username }}
          </p>
        </div>

        <!-- Password -->
        <div>
          <label class="block mb-1 font-medium">Password</label>
          <Password
            v-model="form.password"
            toggleMask
            placeholder="Enter password"
            class="w-full"
          />
          <p v-if="errors.password" class="text-red-500 text-sm mt-1">
            {{ errors.password }}
          </p>
        </div>

        <Button type="submit" label="Login" class="w-full mt-2" />
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import Button from "primevue/button";

const form = reactive({
  username: "",
  password: "",
});

const errors = reactive({
  username: "",
  password: "",
});

const onLogin = () => {
  // Reset errors
  errors.username = "";
  errors.password = "";

  // Simple validation
  if (!form.username) errors.username = "Username is required";
  if (!form.password) errors.password = "Password is required";

  if (errors.username || errors.password) return;

  // TODO: Call API login
  console.log("Logging in", form.username, form.password);
};
</script>

<style scoped>
/* Tailwind đã handle styling, thêm style PrimeVue nếu muốn */
</style>
