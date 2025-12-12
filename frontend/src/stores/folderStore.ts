import { defineStore } from 'pinia'
import { folderApi, type Folder } from '@/api/folderApi'

export const useFolderStore = defineStore('folders', {
  state: () => ({
    tree: [] as Folder[],
    selectedId: null as number | null,

    searchQuery: '',
    searchResults: [] as Folder[],
    searchPage: 1,
    searchHasMore: false,
    searchLimit: 100,

    searchDebounce: null as ReturnType<typeof setTimeout> | null,
    searchLoadingInitial: false,
    searchLoadingMore: false,

    openNodes: new Set<number>(),
    loading: false,
  }),

  getters: {
    selectedChildren(state): Folder[] {
      if (state.searchQuery.trim()) return state.searchResults
      if (state.selectedId === null) return []

      const find = (nodes: Folder[]): Folder[] => {
        for (const n of nodes) {
          if (n.id === state.selectedId) return n.children ?? []
          if (n.children) {
            const f = find(n.children)
            if (f.length) return f
          }
        }
        return []
      }
      return find(state.tree)
    },

    currentPath(state): Folder[] {
      if (!state.selectedId) return []

      const path: Folder[] = []

      const traverse = (nodes: Folder[], chain: Folder[] = []): boolean => {
        for (const n of nodes) {
          const next = [...chain, n]
          if (n.id === state.selectedId) {
            path.push(...next)
            return true
          }
          if (n.children && traverse(n.children, next)) return true
        }
        return false
      }

      traverse(state.tree)
      return path
    },
  },

  actions: {
    async loadTree() {
      this.loading = true
      this.tree = await folderApi.getTree()
      this.loading = false
    },

    selectFolder(id: number) {
      this.selectedId = id
    },

    setSearchQuery(q: string) {
      this.searchQuery = q

      if (this.searchDebounce) {
        clearTimeout(this.searchDebounce)
        this.searchDebounce = null
      }

      if (!q.trim()) {
        this.searchResults = []
        this.searchHasMore = false
        this.searchPage = 1
        return
      }

      this.searchDebounce = setTimeout(() => {
        this.startSearch()
      }, 300)
    },

    async startSearch() {
      this.searchPage = 1
      this.searchLoadingInitial = true
      this.searchHasMore = false

      try {
        const res = await folderApi.search(this.searchQuery, 1, this.searchLimit)
        this.searchResults = res.data
        this.searchHasMore = !!res.hasMore
      } finally {
        this.searchLoadingInitial = false
      }
    },

    async loadMoreSearch() {
      if (!this.searchHasMore || this.searchLoadingMore) return

      this.searchLoadingMore = true
      this.searchPage++

      try {
        const res = await folderApi.search(this.searchQuery, this.searchPage, this.searchLimit)

        const newItems = res.data.filter(
          (item: Folder) => !this.searchResults.some((x) => x.id === item.id),
        )

        this.searchResults.push(...newItems)
        this.searchHasMore = !!res.hasMore
      } catch (err) {
        console.error(err)
        this.searchPage = Math.max(1, this.searchPage - 1)
      } finally {
        this.searchLoadingMore = false
      }
    },

    openParents(id: number) {
      const traverse = (nodes: Folder[], chain: number[] = []): boolean => {
        for (const n of nodes) {
          if (n.id === id) {
            chain.forEach((c) => this.openNodes.add(c))
            return true
          }
          if (n.children && traverse(n.children, [...chain, n.id])) return true
        }
        return false
      }
      traverse(this.tree)
    },

    navigateToFolder(id: number) {
      this.selectFolder(id)
      this.openParents(id)

      this.searchQuery = ''
      this.searchResults = []
      this.searchHasMore = false
      this.searchPage = 1
    },
  },
})
