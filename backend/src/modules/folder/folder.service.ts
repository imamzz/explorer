  import { prisma } from "../../core/database";
  import { FolderRepository } from "./folder.repository";
  import type {
    FolderTreeNode,
  } from "./folder.types";

  export const FolderService = {

    async buildTree() {
      const all = await FolderRepository.findAll();
      const map = new Map<number | "root", any[]>();
      for (const f of all) {
        const pid = f.parentId ?? "root";
        if (!map.has(pid)) map.set(pid, []);
        map.get(pid)!.push(f);
      }
      const build = (parentKey: number | "root"): FolderTreeNode[] => {
        const list = map.get(parentKey) ?? [];
        return list.map((node) => ({
          id: node.id,
          name: node.name,
          type: node.type,
          parentId: node.parentId,
          createdAt: node.createdAt,
          updatedAt: node.updatedAt,
          children: build(node.id),
        }));
      };
      return build("root");
    },

    async searchPaginated(query: string, page = 1, limit = 50) {
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      prisma.folder.findMany({
        where: { name: { contains: query, mode: "insensitive" } },
        orderBy: { name: "asc" },
        take: limit,
        skip,
      }),
      prisma.folder.count({
        where: { name: { contains: query, mode: "insensitive" } },
      })
    ]);

    return {
      data: items,
      page,
      limit,
      total,
      hasMore: skip + items.length < total
    };
  }

  };
