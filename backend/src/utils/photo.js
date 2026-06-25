import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const UPLOAD_DIR = path.join(__dirname, '../../uploads/photo')

export function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true })
  }
}

export function decodeBase64Image(base64img) {
  if (!base64img || typeof base64img !== 'string') {
    throw new Error('Invalid base64 image')
  }
  const match = base64img.match(/^data:image\/(\w+);base64,(.+)$/)
  const data = match ? match[2] : base64img
  return Buffer.from(data, 'base64')
}

export function photoUrlFor(profileCode) {
  return `/app/upload/photo/${profileCode}.png`
}

export function photoFilePath(profileCode) {
  return path.join(UPLOAD_DIR, `${profileCode}.png`)
}

export function savePhotoFile(profileCode, buffer) {
  ensureUploadDir()
  const filePath = photoFilePath(profileCode)
  fs.writeFileSync(filePath, buffer)
  return photoUrlFor(profileCode)
}

export function deletePhotoFile(profileCode) {
  const filePath = photoFilePath(profileCode)
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }
}
