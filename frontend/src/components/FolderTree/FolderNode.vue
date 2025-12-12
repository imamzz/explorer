<script setup lang="ts">
import { computed } from 'vue'
import type { Folder } from '@/api/folderApi'
import { useFolderStore } from '@/stores/folderStore'
import FolderNode from './FolderNode.vue'

import ChevronRight from '../icons/IconChevronRight.vue'
import ChevronDown from '../icons/IconChevronDown.vue'
import IconFolder from '../icons/IconFolder.vue'
import IconFile from '../icons/IconFile.vue'

const props = defineProps<{ node: Folder }>()
const store = useFolderStore()

const isOpen = computed({
  get: () => store.openNodes.has(props.node.id),
  set(val: boolean) {
    if (val) store.openNodes.add(props.node.id)
    else store.openNodes.delete(props.node.id)
  },
})

const isSelected = computed(() => store.selectedId === props.node.id)

const iconComponent = computed(() => {
  if (props.node.type === 'folder') return IconFolder
  return IconFile
})

function toggle() {
  if (props.node.type !== 'folder') return
  isOpen.value = !isOpen.value
}

function select() {
  store.selectFolder(props.node.id)
}
</script>

<template>
  <div class="folder-node">
    <div class="folder-label" :class="{ selected: isSelected }" @click="select">
      <span v-if="props.node.type === 'folder'" class="toggle" @click.stop="toggle">
        <component :is="isOpen ? ChevronRight : ChevronDown" />
      </span>

      <span class="icon">
        <component :is="iconComponent" />
      </span>

      <span class="folder-name">
        {{ props.node.name }}
      </span>
    </div>

    <div v-if="isOpen" class="folder-children">
      <FolderNode v-for="child in props.node.children" :key="child.id" :node="child" />
    </div>
  </div>
</template>

<style scoped>
.folder-node {
  padding-left: 4px;
}

.folder-label {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border-radius: 4px;
  cursor: pointer;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.folder-label:hover {
  background: #f3f3f3;
}

.selected {
  background: #d6e7ff;
  font-weight: 600;
}

.toggle {
  width: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.icon {
  width: 18px;
  flex-shrink: 0;
  display: flex;
}

.folder-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.folder-children {
  margin-top: 2px;
  margin-left: 12px;
  border-left: 1px dashed #ddd;
}
</style>
