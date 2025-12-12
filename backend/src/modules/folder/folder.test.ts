import { describe, it, expect, mock } from "bun:test";
import { FolderService } from "../../../src/modules/folder/folder.service";
import { FolderRepository } from "../../../src/modules/folder/folder.repository";

describe("FolderService.buildTree (unit)", () => {
  it("builds nested tree structure", async () => {
    mock.spy(FolderRepository, "findAll", () => Promise.resolve([
      { id:1, name:"Root", parentId:null, createdAt:new Date(), updatedAt:new Date() },
      { id:2, name:"Child A", parentId:1, createdAt:new Date(), updatedAt:new Date() },
      { id:3, name:"Child B", parentId:1, createdAt:new Date(), updatedAt:new Date() },
      { id:4, name:"Grand", parentId:2, createdAt:new Date(), updatedAt:new Date() },
    ]));

    const tree = await FolderService.buildTree();

    expect(tree.length).toBe(1);
    expect(tree[0].children.length).toBe(2);
    expect(tree[0].children[0].children.length).toBe(1);
  });
});
