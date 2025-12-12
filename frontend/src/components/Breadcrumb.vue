<script setup lang="ts">
import { useFolderStore } from '@/stores/folderStore'
import { computed } from 'vue'
import type { Folder } from '@/api/folderApi'
const store = useFolderStore()

const breadcrumb = computed<Folder[]>(() => {
  if (!store.selectedId) return []

  const path: Folder[] = []

  function traverse(node: Folder, trail: Folder[]): boolean {
    if (node.id === store.selectedId) {
      path.push(...trail, node)
      return true
    }
    for (const child of node.children ?? []) {
      if (traverse(child, [...trail, node])) return true
    }
    return false
  }

  for (const root of store.tree) traverse(root, [])

  return path
})
function goTo(item: Folder) {
  store.selectFolder(item.id)
  store.openParents(item.id)
}
</script>

<template>
  <div class="breadcrumb">
    <span class="crumb" v-for="(item, i) in breadcrumb" :key="item.id" @click="goTo(item)">
      {{ item.name }}
      <span v-if="i < breadcrumb.length - 1" class="separator">/</span>
    </span>
  </div>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.crumb {
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}

.crumb:hover {
  background: #e8f0ff;
}

.separator {
  margin: 0 4px;
  opacity: 0.6;
}
</style>
