import * as photoRepo from '../repositories/photo.repository.js'
import { assertProfileExists } from './profile.service.js'
import {
  decodeBase64Image,
  deletePhotoFile,
  photoFilePath,
  savePhotoFile,
} from '../utils/photo.js'

export async function uploadPhoto(profileCode, base64img) {
  await assertProfileExists(profileCode)
  const buffer = decodeBase64Image(base64img)
  const filePath = photoFilePath(profileCode)
  const photoUrl = savePhotoFile(profileCode, buffer)
  await photoRepo.upsertPhoto(profileCode, filePath)
  return { profileCode: Number(profileCode), photoUrl }
}

export async function downloadPhoto(profileCode) {
  await assertProfileExists(profileCode)
  const filePath = await photoRepo.getPhotoPath(profileCode)
  if (!filePath) {
    const err = new Error('Photo not found')
    err.status = 404
    throw err
  }
  return filePath
}

export async function removePhoto(profileCode) {
  await assertProfileExists(profileCode)
  await photoRepo.deletePhoto(profileCode)
  deletePhotoFile(profileCode)
  return { profileCode: Number(profileCode) }
}
