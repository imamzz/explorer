<script setup lang="ts">
import { onMounted } from 'vue'
import { useFolderStore } from '@/stores/folderStore'
import FolderNode from './FolderNode.vue'

const store = useFolderStore()

onMounted(() => {
  if (store.tree.length === 0) store.loadTree()
})
</script>

<template>
  <div class="folder-tree">
    <div v-if="store.loading" class="loading">Loading folders...</div>

    <FolderNode v-for="node in store.tree" :key="node.id" :node="node" />
  </div>
</template>

<style scoped>
.folder-tree {
  font-family: Inter, Arial, sans-serif;
  font-size: 13px;
  color: #2d2d2d;
  padding: 4px 0;
}

.loading {
  padding: 12px;
  font-size: 13px;
  opacity: 0.7;
  font-style: italic;
}
</style>
