<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-bold">Upstreams</h3>
      <UButton size="sm" @click="isOpen = true">Add Upstream</UButton>
    </div>

    <UTable :rows="upstreams || []" :columns="columns" :loading="pending">
      <template #status-data="{ row }">
        <UBadge :color="row.lastFetchStatus === 200 ? 'green' : 'red'">
          {{ row.lastFetchStatus === 200 ? 'OK' : 'Error' }}
        </UBadge>
      </template>
      <template #actions-data="{ row }">
        <div class="flex space-x-2">
          <UButton @click="testFetch(row.url)" size="xs" variant="ghost" icon="i-heroicons-bolt" title="Test Fetch" />
          <UButton @click="deleteItem(row._id)" size="xs" variant="ghost" color="red" icon="i-heroicons-trash" />
        </div>
      </template>
    </UTable>

    <!-- Add Modal -->
    <UModal v-model="isOpen">
      <div class="p-6">
        <h3 class="text-lg font-bold mb-4">Add Upstream</h3>
        <form @submit.prevent="createItem" class="space-y-4">
          <UFormGroup label="Name">
            <UInput v-model="newItem.name" required />
          </UFormGroup>
          <UFormGroup label="URL">
            <UInput v-model="newItem.url" required />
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
  { key: 'url', label: 'URL' },
  { key: 'status', label: 'Last Status' },
  { key: 'actions', label: 'Actions' }
];

const { data: upstreams, refresh, pending } = await useFetch('/api/admin/upstreams', {
  query: { scope: props.scope, userId: props.userId }
});

const isOpen = ref(false);
const creating = ref(false);
const newItem = ref({ name: '', url: '' });
const toast = useToast();

const createItem = async () => {
  creating.value = true;
  try {
    await $fetch('/api/admin/upstreams', {
      method: 'POST',
      body: {
        ...newItem.value,
        scope: props.scope,
        userId: props.userId
      }
    });
    isOpen.value = false;
    newItem.value = { name: '', url: '' };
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
    await $fetch(`/api/admin/upstreams/${id}`, { method: 'DELETE' });
    refresh();
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.data?.message, color: 'red' });
  }
};

const testFetch = async (url: string) => {
  try {
    const res: any = await $fetch('/api/admin/test-fetch', {
      method: 'POST',
      body: { url }
    });
    if (res.success) {
      toast.add({ title: 'Success', description: `Fetched ${res.size} bytes in ${res.duration}ms`, color: 'green' });
    } else {
      toast.add({ title: 'Failed', description: res.error, color: 'red' });
    }
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.message, color: 'red' });
  }
};
</script>
