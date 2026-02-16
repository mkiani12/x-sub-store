<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-bold">Static Nodes</h3>
      <UButton size="sm" @click="isOpen = true">Add Static Node</UButton>
    </div>

    <UTable :rows="nodes || []" :columns="columns" :loading="pending">
      <template #actions-data="{ row }">
        <div class="flex space-x-2">
          <UButton @click="deleteItem(row._id)" size="xs" variant="ghost" color="red" icon="i-heroicons-trash" />
        </div>
      </template>
    </UTable>

    <!-- Add Modal -->
    <UModal v-model="isOpen">
      <div class="p-6">
        <h3 class="text-lg font-bold mb-4">Add Static Node</h3>
        <form @submit.prevent="createItem" class="space-y-4">
          <UFormGroup label="Name">
            <UInput v-model="newItem.name" required />
          </UFormGroup>
          <UFormGroup label="Content (URI)">
            <UTextarea v-model="newItem.content" required rows="4" placeholder="vmess://..." />
          </UFormGroup>
          <div class="flex justify-end space-x-2">
            <UButton variant="ghost" @click="isOpen = false">Cancel</UButton>
            <UButton type="submit" :loading="creating">Add</UButton>
          </div>
        </form>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  scope: 'USER' | 'GLOBAL';
  userId?: string;
}>();

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'actions', label: 'Actions' }
];

const { data: nodes, refresh, pending } = await useFetch('/api/admin/static-nodes', {
  query: { scope: props.scope, userId: props.userId }
});

const isOpen = ref(false);
const creating = ref(false);
const newItem = ref({ name: '', content: '' });
const toast = useToast();

const createItem = async () => {
  creating.value = true;
  try {
    await $fetch('/api/admin/static-nodes', {
      method: 'POST',
      body: {
        ...newItem.value,
        scope: props.scope,
        userId: props.userId
      }
    });
    isOpen.value = false;
    newItem.value = { name: '', content: '' };
    refresh();
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.data?.message, color: 'red' });
  } finally {
    creating.value = false;
  }
};

const deleteItem = async (id: string) => {
  if (!confirm('Are you sure?')) return;
  try {
    await $fetch(`/api/admin/static-nodes/${id}`, { method: 'DELETE' });
    refresh();
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.data?.message, color: 'red' });
  }
};
</script>
