<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    <UCard>
      <template #header>
        <h2 class="text-xl font-bold">Global Upstreams</h2>
      </template>
      <UpstreamList scope="GLOBAL" />
    </UCard>

    <UCard>
      <template #header>
        <h2 class="text-xl font-bold">Global Static Nodes</h2>
      </template>
      <StaticNodeList scope="GLOBAL" />
    </UCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});
</script>
