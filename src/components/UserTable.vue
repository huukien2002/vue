<script setup lang="ts">
import { inject } from "vue";
import DataTable from "primevue/datatable";
import Column from "primevue/column";

const context = inject<any>("userContext");
</script>

<template>
  <div class="mt-6">
    <DataTable
      :value="context.users"
      dataKey="id"
      stripedRows
      :rows="context.pageSize"
      :totalRecords="context.total"
      :first="(context.page - 1) * context.pageSize"
      @page="(e) => context.onPageChange(e)"
      class="rounded-lg shadow-sm border border-gray-200"
    >
      <Column field="id" header="ID" style="width: 80px" />
      <Column field="username" header="Username" sortable />
      <Column field="email" header="Email" sortable />
      <Column field="gender" header="Gender" sortable />
      <Column field="age" header="Age" sortable />

      <!-- Trạng thái loading -->
      <template #empty>
        <div class="text-gray-500 py-4">No users found.</div>
      </template>
    </DataTable>

    <!-- Error -->
    <div
      v-if="context.error"
      class="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-md border border-red-200"
    >
      {{ context.error }}
    </div>
  </div>
</template>
