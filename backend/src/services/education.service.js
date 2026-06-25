import * as educationRepo from '../repositories/education.repository.js'
import { assertProfileExists } from './profile.service.js'

export async function getEducations(profileCode) {
  await assertProfileExists(profileCode)
  const data = await educationRepo.findByProfile(profileCode)
  return { data }
}

export async function createEducation(profileCode, body) {
  await assertProfileExists(profileCode)
  const id = await educationRepo.createEducation(profileCode, body)
  return { profileCode: Number(profileCode), id }
}

export async function deleteEducation(profileCode, id) {
  await assertProfileExists(profileCode)
  const deleted = await educationRepo.deleteEducation(profileCode, id)
  if (!deleted) {
    const err = new Error('Education not found')
    err.status = 404
    throw err
  }
  return { profileCode: Number(profileCode) }
}
