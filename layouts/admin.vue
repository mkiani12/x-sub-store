<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Sidebar -->
    <aside class="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col">
      <div class="p-4 border-b dark:border-gray-700">
        <h1 class="text-xl font-bold text-primary-500">V2Ray Hub</h1>
      </div>
      <nav class="p-4 space-y-2 flex-1">
        <UVerticalNavigation :links="links" />
      </nav>
      <div class="p-4 border-t dark:border-gray-700">
        <UButton variant="ghost" color="red" block @click="logout">Logout</UButton>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-auto p-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { logout } = useAuth();
const links = [
  { label: 'Users', to: '/admin/users', icon: 'i-heroicons-users' },
  { label: 'Global Settings', to: '/admin/settings', icon: 'i-heroicons-cog' },
];
</script>
