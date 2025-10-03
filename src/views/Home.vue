<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import Say from "../components/Say.vue";
import Card from "../components/Card.vue";
import { defineAsyncComponent } from "vue";

const AsyncHello = defineAsyncComponent({
  loader: () =>
    new Promise((resolve) => {
      setTimeout(() => resolve(import("../components/Hello.vue")), 1000);
    }),
  loadingComponent: { template: "<p>Loading...</p>" },
  errorComponent: { template: "<p>Error!</p>" },
  delay: 0, // hiển thị loading ngay
  timeout: 3000, // nếu >3s thì show error
});
const msg = "hi";
const htmlContent = ref(
  '<p style="color:blue;">Hello <strong>Vue 3!</strong></p>'
);

const onUpdate = (value: string) => {
  console.log("Received from child:", value);
};

const count = ref({
  value: 0,
  name: "count",
});
const increment = () => {
  count.value.value++;
  count.value.name = "count v1";
};

const name = ref("Kien");
const firstName = ref("firstName");
const lastName = ref("lastName");

const fullName = computed({
  get: () => `${firstName.value} ${lastName.value}`,
  set: (newValue: string) => {
    [firstName.value, lastName.value] = newValue.split(" ");
  },
});

// watch(source, callback)
const number = ref(0);
watch(number, (newVal, oldVal) => {
  console.log(`Count thay đổi: ${oldVal} -> ${newVal}`);
});

const message = ref("Loading...");

onMounted(() => {
  console.log("✅ Component đã mount");
  setTimeout(() => {
    message.value = "Hello Vue 3!";
  }, 1000);
});

const isCheckColor = ref(true);
const isActive = ref(false);

const toggle = () => {
  isActive.value = !isActive.value;
};
</script>

<template>
  <h1 :style="{ color: isCheckColor ? 'red' : 'green' }">
    {{ isCheckColor ? "Đỏ" : "Xanh" }}
  </h1>

  <button :class="{ active: isActive }" @click="toggle">Click Me</button>
  <p>{{ message }}</p>

  <button @click="number++">Watch Callback Click: {{ number }}</button>
  <p>Họ tên: {{ fullName }}</p>
  <input v-model="fullName" />

  <div>
    <p>Count: {{ count.value }} {{ count.name }}</p>
    <button @click="increment">+1</button>
  </div>
  <AsyncHello />
  <div v-html="htmlContent"></div>
  <Say @update="onUpdate" :msg="msg" />
  <Card>
    <template #header>
      <h2>Slot 1</h2>
    </template>
    <template #default>
      <h2>Slot 2</h2>
    </template>
    <template #footer>
      <h3>Slot 3</h3>
    </template>
  </Card>
</template>

<style scoped>
button {
  padding: 10px 20px;
  border: 1px solid #1976d2;
  border-radius: 6px;
  cursor: pointer;
}

.active {
  background-color: #1976d2;
  color: white;
}
</style>
