import { Elysia } from "elysia";
import { FolderService } from "./folder.service";

export const folderRouter = new Elysia({ prefix: "/folders" })
  .get("/tree", async () => {
    const tree = await FolderService.buildTree();
    return { data: tree };
  })

  .get("/search", async ({ query }) => {
    const q = String(query.q || "");
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 50);

    const result = await FolderService.searchPaginated(q, page, limit);
    return result;
  })