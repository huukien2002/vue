<template>
  <div class="flex items-center justify-center space-x-4 mt-4">
    <!-- Prev button -->
    <button
      @click="prev"
      :disabled="context.page === 1"
      class="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Prev
    </button>

    <!-- Current page -->
    <span class="text-gray-700 font-medium">
      {{ context.page }} / {{ totalPage }}
    </span>

    <!-- Next button -->
    <button
      @click="next"
      :disabled="context.page === totalPage"
      class="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Next
    </button>
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from "vue";

const context = inject<any>("userContext");

const totalPage = computed(() => Math.ceil(context.total / context.pageSize));

const prev = () => {
  if (context.page > 1) {
    context.page--;
    context.fetchUsers();
  }
};

const next = () => {
  if (context.page < totalPage.value) {
    context.page++;
    context.fetchUsers();
  }
};
</script>
