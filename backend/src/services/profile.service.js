import * as profileRepo from '../repositories/profile.repository.js'
import { generateUniqueProfileCode } from '../utils/profileCode.js'

export async function getProfile(profileCode) {
  return profileRepo.findProfile(profileCode)
}

export async function createProfile(data) {
  const profileCode = await generateUniqueProfileCode()
  await profileRepo.createProfile(profileCode, data)
  return { profileCode }
}

export async function updateProfile(profileCode, data) {
  const updated = await profileRepo.updateProfile(profileCode, data)
  if (!updated) return null
  return { profileCode: Number(profileCode) }
}

export async function assertProfileExists(profileCode) {
  const exists = await profileRepo.profileExists(profileCode)
  if (!exists) {
    const err = new Error('Profile not found')
    err.status = 404
    throw err
  }
}

export async function getWorkingExperience(profileCode) {
  await assertProfileExists(profileCode)
  const workingExperience = await profileRepo.getWorkingExperience(profileCode)
  return { workingExperience }
}

export async function updateWorkingExperience(profileCode, workingExperience) {
  await assertProfileExists(profileCode)
  await profileRepo.updateWorkingExperience(profileCode, workingExperience)
  return { profileCode: Number(profileCode) }
}
