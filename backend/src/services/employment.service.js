import * as employmentRepo from '../repositories/employment.repository.js'
import { assertProfileExists } from './profile.service.js'

export async function getEmployments(profileCode) {
  await assertProfileExists(profileCode)
  const data = await employmentRepo.findByProfile(profileCode)
  return { data }
}

export async function createEmployment(profileCode, body) {
  await assertProfileExists(profileCode)
  const id = await employmentRepo.createEmployment(profileCode, body)
  return { profileCode: Number(profileCode), id }
}

export async function deleteEmployment(profileCode, id) {
  await assertProfileExists(profileCode)
  const deleted = await employmentRepo.deleteEmployment(profileCode, id)
  if (!deleted) {
    const err = new Error('Employment not found')
    err.status = 404
    throw err
  }
  return { profileCode: Number(profileCode) }
}
