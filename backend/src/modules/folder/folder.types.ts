export type FolderTreeNode = {
  id: number
  name: string
  type: string
  parentId: number | null
  createdAt: Date
  updatedAt: Date
  children: FolderTreeNode[]
}
