import { Hono } from "hono"
import { db } from "../db"
import { repositories } from "../db/schema"
import { eq } from "drizzle-orm"

const app = new Hono()

async function getRepoListHtml() {
  const repos = await db.select().from(repositories)
  return repos.map(repo => 
    `<div class="repo-item">
      <strong>${repo.name}</strong><br>
      <small>${repo.path}</small>
    </div>`
  ).join('') || '<div>No repositories added yet</div>'
}

app.get("/repositories", async (c) => {
  const repos = await db.select().from(repositories)
  return c.json(repos)
})

app.post("/repositories", async (c) => {
  const formData = await c.req.formData()
  const repoFile = formData.get('repoPath') as File
  
  if (!repoFile) {
    return c.html('Error: Please select a directory', 400)
  }
  
  const fullPath = repoFile.webkitRelativePath
  const repoName = fullPath.split('/')[0]
  
  await db.insert(repositories).values({
    name: repoName,
    path: repoName,
  })
  
  return c.html(await getRepoListHtml())
})

app.delete("/:id", async (c) => {
  const id = parseInt(c.req.param("id"))
  await db.delete(repositories).where(eq(repositories.id, id))
  return c.json({ success: true })
})

export default app