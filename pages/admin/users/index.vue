<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Users</h2>
      <UButton @click="isOpen = true">Add User</UButton>
    </div>

    <UTable :rows="users || []" :columns="columns" :loading="pending">
      <template #isActive-data="{ row }">
        <UBadge :color="row.isActive ? 'green' : 'red'">{{ row.isActive ? 'Active' : 'Inactive' }}</UBadge>
      </template>
      <template #actions-data="{ row }">
        <div class="flex space-x-2">
          <UButton :to="`/admin/users/${row._id}`" variant="ghost" icon="i-heroicons-pencil-square" />
          <UButton @click="deleteUser(row._id)" variant="ghost" color="red" icon="i-heroicons-trash" />
        </div>
      </template>
    </UTable>

    <!-- Create User Modal -->
    <UModal v-model="isOpen">
      <div class="p-6">
        <h3 class="text-lg font-bold mb-4">Create User</h3>
        <form @submit.prevent="createUser" class="space-y-4">
          <UFormGroup label="Label">
            <UInput v-model="newUser.label" required />
          </UFormGroup>
          <UFormGroup label="Email">
            <UInput v-model="newUser.email" type="email" />
          </UFormGroup>
          <div class="flex justify-end space-x-2">
            <UButton variant="ghost" @click="isOpen = false">Cancel</UButton>
            <UButton type="submit" :loading="creating">Create</UButton>
          </div>
        </form>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const columns = [
  { key: 'label', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'isActive', label: 'Status' },
  { key: 'actions', label: 'Actions' }
];

const { data: users, refresh, pending } = await useFetch('/api/admin/users');
const isOpen = ref(false);
const creating = ref(false);
const newUser = ref({ label: '', email: '' });
const toast = useToast();

const createUser = async () => {
  creating.value = true;
  try {
    const res: any = await $fetch('/api/admin/users', {
      method: 'POST',
      body: newUser.value
    });
    isOpen.value = false;
    newUser.value = { label: '', email: '' };
    refresh();
    toast.add({ title: 'User created', description: `Token generated successfully` });
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.data?.message, color: 'red' });
  } finally {
    creating.value = false;
  }
};

const deleteUser = async (id: string) => {
  if (!confirm('Are you sure? This will delete all user data.')) return;
  try {
    await $fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
    refresh();
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.data?.message, color: 'red' });
  }
};
</script>
