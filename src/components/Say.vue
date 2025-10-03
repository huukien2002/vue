<script setup lang="ts">
import { defineProps } from "vue";
import { defineEmits } from "vue";

const emit = defineEmits<{
  (e: "update", value: string): void;
}>();

const handleClick = () => {
  emit("update", "Hello from child!");
};

// khai báo props
const props = defineProps<{
  msg: string;
}>();
</script>

<template>
  <p>{{ msg }}</p>
  <button @click="handleClick">Click me</button>
</template>
