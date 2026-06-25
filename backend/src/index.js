import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import profileRoutes from './routes/profile.routes.js'
import photoRoutes from './routes/photo.routes.js'
import workingExperienceRoutes from './routes/workingExperience.routes.js'
import employmentRoutes from './routes/employment.routes.js'
import educationRoutes from './routes/education.routes.js'
import skillRoutes from './routes/skill.routes.js'
import { errorHandler } from './middleware/index.js'
import { ensureUploadDir } from './utils/photo.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const port = process.env.PORT || 8080

ensureUploadDir()

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json({ limit: '10mb' }))

app.use('/app/upload/photo', express.static(path.join(__dirname, '../uploads/photo')))

app.use('/api/profile', profileRoutes)
app.use('/api/photo', photoRoutes)
app.use('/api/working-experience', workingExperienceRoutes)
app.use('/api/employment', employmentRoutes)
app.use('/api/education', educationRoutes)
app.use('/api/skill', skillRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use(errorHandler)

app.listen(port, () => {
  console.log(`Dummy CV Form API running on http://localhost:${port}`)
})
