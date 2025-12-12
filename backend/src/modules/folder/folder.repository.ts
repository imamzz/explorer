import { prisma } from "../../core/database";

export interface FolderData {
  id: number;
  name: string;
  type: string | null;
  parentId: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface FolderRepositoryType {
  findAll(): Promise<FolderData[]>;
  search(query: string, skip: number, limit: number): Promise<FolderData[]>;
  countSearch(query: string): Promise<number>;
}

export const FolderRepository: FolderRepositoryType = {
  async findAll() {
    return prisma.folder.findMany({
      orderBy: { id: "asc" },
    });
  },

  async search(query, skip, limit) {
    return prisma.folder.findMany({
      where: { name: { contains: query, mode: "insensitive" } },
      orderBy: { name: "asc" },
      skip,
      take: limit,
    });
  },

  async countSearch(query) {
    return prisma.folder.count({
      where: { name: { contains: query, mode: "insensitive" } },
    });
  }
};
