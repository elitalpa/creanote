// Injects the server-rendered app into dist/index.html so the page ships with its content
// (like the previous Next.js static export), then removes the temporary SSR bundle.
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const serverDir = path.join(root, "dist-server")
const indexPath = path.join(root, "dist", "index.html")
const placeholder = "<!--app-html-->"

const { render } = await import(
  pathToFileURL(path.join(serverDir, "entry-server.js")).href
)
const template = await fs.readFile(indexPath, "utf8")
if (!template.includes(placeholder)) {
  throw new Error(`Missing ${placeholder} placeholder in ${indexPath}`)
}

await fs.writeFile(indexPath, template.replace(placeholder, render()))
await fs.rm(serverDir, { recursive: true, force: true })
console.log("Prerendered dist/index.html")
