import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { folderRouter } from "./modules/folder/folder.controller";

export const app = new Elysia()
  .use(
    cors({
      origin: ["http://localhost:5173"],
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type"],
    })
  )
  .get("/", () => ({ status: "ok" }))
  .group("/api", (api) => api.group("/v1", (v1) => v1.use(folderRouter)));
