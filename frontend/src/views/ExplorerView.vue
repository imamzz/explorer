<script setup lang="ts">
import { ref, nextTick } from 'vue'
import FolderTree from '@/components/FolderTree/FolderTree.vue'
import { useFolderStore } from '@/stores/folderStore'
import type { Folder } from '@/api/folderApi'
import Breadcrumb from '@/components/Breadcrumb.vue'
import IconFolder from '@/components/icons/IconFolder.vue'
import IconFile from '@/components/icons/IconFile.vue'

const store = useFolderStore()

function openFolder(folder: Folder) {
  if (folder.type !== 'folder') return
  store.selectFolder(folder.id)
  store.openNodes.add(folder.id)
  store.openParents(folder.id)
}

function openFolderFromSearch(item: Folder) {
  store.searchQuery = ''
  store.searchResults = []

  store.selectFolder(item.id)
  store.openParents(item.id)
}

const contentRef = ref<HTMLDivElement | null>(null)

async function handleScroll() {
  const el = contentRef.value
  if (!el) return

  if (!store.searchQuery.trim()) return
  if (!store.searchHasMore) return
  if (store.searchLoadingInitial || store.searchLoadingMore) return

  const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 120
  if (!nearBottom) return

  const items = Array.from(el.querySelectorAll('.folder-item')) as HTMLElement[]
  const lastVisible = items.reverse().find((item) => {
    const rect = item.getBoundingClientRect()
    return rect.top < window.innerHeight
  })

  const anchorOffset = lastVisible ? lastVisible.offsetTop : el.scrollTop

  await store.loadMoreSearch()

  await nextTick()
  await new Promise((r) => requestAnimationFrame(r))

  el.scrollTop = anchorOffset
}
</script>

<template>
  <div class="explorer-layout">
    <div class="header">
      <h2>Explorer</h2>

      <div class="header-controls">
        <div class="breadcrumb-wrap">
          <Breadcrumb />
        </div>

        <input
          v-model="store.searchQuery"
          @input="store.setSearchQuery(store.searchQuery)"
          placeholder="Search..."
          class="search-box"
        />
      </div>
    </div>

    <aside class="sidebar">
      <FolderTree />
    </aside>

    <main class="content" ref="contentRef" @scroll="handleScroll">
      <div v-if="store.searchLoadingInitial" class="search-loading">Searching...</div>

      <template v-if="store.searchQuery.trim()">
        <div
          v-for="item in store.searchResults"
          :key="item.id"
          class="folder-item"
          @click="openFolderFromSearch(item)"
        >
          <span class="icon"
            ><component :is="item.type === 'folder' ? IconFolder : IconFile"
          /></span>
          <span>{{ item.name }}</span>
        </div>

        <div v-if="store.searchLoadingMore" class="loading-more">Loading more...</div>

        <div
          v-if="store.searchLoadingInitial && store.searchResults.length === 0"
          class="search-loading"
        >
          Searching...
        </div>
        <div
          v-else-if="!store.searchLoadingInitial && store.searchResults.length === 0"
          class="no-result"
        >
          No results found
        </div>
      </template>

      <template v-else>
        <div
          v-for="child in store.selectedChildren"
          :key="child.id"
          class="folder-item"
          @dblclick="openFolder(child)"
        >
          <component :is="child.type === 'folder' ? IconFolder : IconFile" />
          <span>{{ child.name }}</span>
        </div>
      </template>
    </main>
  </div>
</template>

<style scoped>
.explorer-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  color: #2a2a2a;
  font-family: Inter, system-ui, sans-serif;
}

.header {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: #ffffff;
  border-bottom: 1px solid #e3e3e3;
  width: 100%;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
  justify-content: space-between;
}
.breadcrumb-wrap {
  flex: 1;
  min-width: 0;

  overflow: hidden;
}

.search-box {
  width: 220px;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #d0d0d0;
  background: #fafafa;
}

.search-box:focus {
  background: #fff;
  border-color: #7aa7ff;
  box-shadow: 0 0 0 2px rgba(122, 167, 255, 0.25);
  outline: none;
}

.header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  width: 244px;
}

.sidebar {
  width: 280px;
  background: #ffffff;
  border-right: 1px solid #e3e3e3;
  padding: 12px;
  overflow-y: auto;
  height: calc(100vh - 56px);
  position: absolute;
  top: 56px;
  bottom: 0;
}

.content {
  margin-left: 280px;
  padding: 16px;
  overflow-y: auto;
  height: calc(100vh - 56px);
  border-radius: 0 0 0 8px;
}

.folder-item {
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 14px;
}

.folder-item:hover {
  background: #e9efff;
}

.icon {
  width: 18px;
  display: flex;
  align-items: center;
  opacity: 0.8;
}

.no-result {
  padding: 16px;
  opacity: 0.6;
  font-style: italic;
}
.loading-more {
  padding: 12px;
  text-align: center;
  opacity: 0.8;
}
.search-loading {
  padding: 16px;
  text-align: center;
  opacity: 0.8;
}
</style>
