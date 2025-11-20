import path from 'path'
import fs from 'fs'
import express from 'express'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.resolve(__dirname, '../client/dist')

export default function attachFrontend(app) {
  app.use(express.static(distDir))
  app.get(/^\/(?!api\/).*/, (req, res) => {
    const indexHtml = path.join(distDir, 'index.html')
    if (fs.existsSync(indexHtml)) return res.sendFile(indexHtml)
    return res
      .status(500)
      .send('Frontend not built. Run: npm --prefix ./client run build')
  })
}
