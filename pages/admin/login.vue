<template>
  <div class="flex items-center justify-center min-h-screen">
    <UCard class="w-full max-w-sm">
      <template #header>
        <h3 class="text-xl font-bold">Admin Login</h3>
      </template>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <UFormGroup label="Email">
          <UInput v-model="form.email" type="email" required />
        </UFormGroup>
        <UFormGroup label="Password">
          <UInput v-model="form.password" type="password" required />
        </UFormGroup>
        <UButton type="submit" block :loading="loading">Login</UButton>
      </form>
    </UCard>
  </div>
</template>

<script setup lang="ts">
const form = ref({ email: '', password: '' });
const loading = ref(false);
const { login } = useAuth();
const toast = useToast();

const handleLogin = async () => {
  loading.value = true;
  try {
    await login(form.value);
    navigateTo('/admin/users');
  } catch (e: any) {
    toast.add({ title: 'Error', description: e.data?.message || 'Login failed', color: 'red' });
  } finally {
    loading.value = false;
  }
};
</script>
