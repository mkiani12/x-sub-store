<template>
  <div v-if="user">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">{{ user.label }}</h2>
      <div class="flex space-x-2">
        <UButton @click="preview" variant="soft">Preview Subscription</UButton>
        <UButton @click="deleteUser" color="red">Delete User</UButton>
      </div>
    </div>

    <!-- Token Section -->
    <UCard class="mb-8">
      <template #header>
        <h3 class="text-lg font-bold">Subscription URL</h3>
      </template>
      <div class="flex items-center space-x-4">
        <UInput v-model="subUrl" readonly class="flex-1" />
        <UButton @click="copyUrl" icon="i-heroicons-clipboard">Copy</UButton>
        <UButton @click="rotateToken" color="yellow" icon="i-heroicons-arrow-path">Rotate Token</UButton>
      </div>
      <p class="text-xs text-gray-500 mt-2 font-mono">Token: {{ user.token }}</p>
    </UCard>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <UCard>
        <template #header>
          <h3 class="text-lg font-bold">User Upstreams</h3>
        </template>
        <UpstreamList scope="USER" :userId="user._id" />
      </UCard>

      <UCard>
        <template #header>
          <h3 class="text-lg font-bold">User Static Nodes</h3>
        </template>
        <StaticNodeList scope="USER" :userId="user._id" />
      </UCard>
    </div>

    <!-- Preview Modal -->
    <UModal v-model="showPreview" fullscreen>
      <div class="p-6 h-full flex flex-col">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">Subscription Preview</h3>
          <UButton @click="showPreview = false" icon="i-heroicons-x-mark" variant="ghost" />
        </div>

        <div v-if="previewData" class="flex-1 overflow-auto space-y-4">
          <div class="grid grid-cols-3 gap-4">
            <UCard>
              <h4 class="font-bold text-gray-500">Total Nodes</h4>
              <p class="text-2xl">{{ previewData.stats.uniqueNodes }}</p>
            </UCard>
            <UCard>
               <h4 class="font-bold text-gray-500">Raw Nodes</h4>
               <p class="text-2xl">{{ previewData.stats.totalRawNodes }}</p>
            </UCard>
            <UCard>
               <h4 class="font-bold text-gray-500">Upstreams</h4>
               <p class="text-2xl">{{ previewData.stats.upstreams }}</p>
            </UCard>
          </div>

          <UCard>
            <template #header>
               <h4 class="font-bold">Upstream Status</h4>
            </template>
            <UTable :rows="previewData.upstreamStatus" />
          </UCard>

          <UCard>
             <template #header>
               <div class="flex justify-between">
                 <h4 class="font-bold">Nodes</h4>
                 <UButton size="xs" @click="copyNodes">Copy</UButton>
               </div>
             </template>
             <pre class="bg-gray-100 dark:bg-gray-800 p-4 rounded text-xs overflow-auto max-h-96">{{ previewData.nodes.join('\n') }}</pre>
          </UCard>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const route = useRoute();
const { data: user, refresh } = await useFetch(`/api/admin/users/${route.params.id}`);
const toast = useToast();
const showPreview = ref(false);
const previewData = ref<any>(null);

const subUrl = computed(() => {
  if (!user.value) return '';
  // Construct URL. In browser, window.location.origin is available
  if (import.meta.client) {
    return `${window.location.origin}/subs/${user.value.token}`;
  }
  return `/subs/${user.value.token}`;
});

const copyUrl = () => {
  navigator.clipboard.writeText(subUrl.value);
  toast.add({ title: 'Copied', color: 'green' });
};

const copyNodes = () => {
  if (previewData.value?.nodes) {
    navigator.clipboard.writeText(previewData.value.nodes.join('\n'));
    toast.add({ title: 'Copied Nodes', color: 'green' });
  }
};

const rotateToken = async () => {
  if (!confirm('This will invalidate the current URL. Continue?')) return;
  try {
    await $fetch(`/api/admin/users/${route.params.id}/rotate-token`, { method: 'POST' });
    refresh();
    toast.add({ title: 'Token Rotated', color: 'green' });
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.message, color: 'red' });
  }
};

const deleteUser = async () => {
  if (!confirm('Delete user and all their data?')) return;
  try {
    await $fetch(`/api/admin/users/${route.params.id}`, { method: 'DELETE' });
    navigateTo('/admin/users');
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.message, color: 'red' });
  }
};

const preview = async () => {
  try {
    const data: any = await $fetch(`/api/admin/users/${route.params.id}/preview`);
    previewData.value = data;
    showPreview.value = true;
  } catch (e: any) {
    toast.add({ title: 'Preview Failed', description: e.message, color: 'red' });
  }
};
</script>
