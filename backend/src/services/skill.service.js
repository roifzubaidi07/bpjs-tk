import * as skillRepo from '../repositories/skill.repository.js'
import { assertProfileExists } from './profile.service.js'

export async function getSkills(profileCode) {
  await assertProfileExists(profileCode)
  const data = await skillRepo.findByProfile(profileCode)
  return { data }
}

export async function createSkill(profileCode, body) {
  await assertProfileExists(profileCode)
  const id = await skillRepo.createSkill(profileCode, body)
  return { profileCode: Number(profileCode), id }
}

export async function deleteSkill(profileCode, id) {
  await assertProfileExists(profileCode)
  const deleted = await skillRepo.deleteSkill(profileCode, id)
  if (!deleted) {
    const err = new Error('Skill not found')
    err.status = 404
    throw err
  }
  return { profileCode: Number(profileCode) }
}
