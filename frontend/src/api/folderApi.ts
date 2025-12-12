export interface Folder {
  id: number
  name: string
  parentId: number | null
  type: 'folder' | 'file'
  children?: Folder[]
}

const BASE_URL = 'http://localhost:3001/api/v1'

export const folderApi = {
  async getTree(): Promise<Folder[]> {
    const res = await fetch(`${BASE_URL}/folders/tree`)
    const json = await res.json()
    if (!res.ok) throw new Error(json.message ?? 'Failed to fetch folder tree')
    return json.data
  },

  async search(query: string, page = 1, limit = 100) {
    const res = await fetch(`${BASE_URL}/folders/search?q=${query}&page=${page}&limit=${limit}`)
    const json = await res.json()
    if (!res.ok) throw new Error('Failed to search')
    return json
  },
}
