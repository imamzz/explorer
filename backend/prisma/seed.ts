import { PrismaClient } from '../generated/prisma'
const prisma = new PrismaClient()

const ROOT_COUNT = 5              
const MAX_CHILDREN = 10           
const MAX_DEPTH = 6               
const FILE_RATIO = 0.4            

const randomWord = () => {
  const words = [
    "alpha", "beta", "gamma", "project", "report",
    "images", "backup", "system", "config", "temp",
    "archive", "private", "public", "assets", "notes"
  ]
  return words[Math.floor(Math.random() * words.length)]
}

async function generateFolder(name: string, parentId?: number) {
  return prisma.folder.create({
    data: { name, type: 'folder', parentId: parentId ?? null }
  })
}

async function generateFile(name: string, parentId: number) {
  return prisma.folder.create({
    data: { name, type: 'file', parentId }
  })
}

async function generateChildren(parentId: number, depth: number) {
  if (depth > MAX_DEPTH) return

  const childrenCount = Math.floor(Math.random() * MAX_CHILDREN) + 1

  for (let i = 0; i < childrenCount; i++) {
    const isFile = Math.random() < FILE_RATIO

    if (isFile) {
      await generateFile(`${randomWord()}-${Date.now()}-${i}.txt`, parentId)
    } else {
      const child = await generateFolder(`${randomWord()}-${i}`, parentId)
      await generateChildren(child.id, depth + 1)
    }
  }
}

async function rebuildClosureTable() {
  const allFolders = await prisma.folder.findMany()

  for (const f of allFolders) {
    await prisma.$executeRaw`
      INSERT INTO folder_closure("ancestorId","descendantId","depth")
      VALUES (${f.id}, ${f.id}, 0)
    `
  }

  for (const f of allFolders) {
    if (!f.parentId) continue

    await prisma.$executeRaw`
      INSERT INTO folder_closure("ancestorId","descendantId","depth")
      SELECT ancestorId, ${f.id}, depth + 1
      FROM folder_closure
      WHERE "descendantId" = ${f.parentId}
    `
  }
}

async function main() {
  console.log("Clearing database...")

  await prisma.$executeRawUnsafe(`TRUNCATE TABLE folder_closure RESTART IDENTITY CASCADE`)
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE "Folder" RESTART IDENTITY CASCADE`)

  console.log("Generating folder structure...")

  const roots = []

  for (let i = 1; i <= ROOT_COUNT; i++) {
    const root = await generateFolder(`root-${randomWord()}-${i}`)
    roots.push(root)
    await generateChildren(root.id, 1)
  }

  console.log("Rebuilding closure table...")
  await rebuildClosureTable()

  console.log("Seed complete")
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
