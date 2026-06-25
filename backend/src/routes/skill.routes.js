import { Router } from 'express'
import * as skillService from '../services/skill.service.js'
import { asyncHandler, profileCodeParam } from '../middleware/index.js'

const router = Router()

router.get(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await skillService.getSkills(req.profileCode)
    res.json(result)
  }),
)

router.post(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await skillService.createSkill(req.profileCode, req.body)
    res.json(result)
  }),
)

router.delete(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const id = Number(req.query.id)
    if (!id) {
      return res.status(400).json({ message: 'Query id is required' })
    }
    const result = await skillService.deleteSkill(req.profileCode, id)
    res.json(result)
  }),
)

export default router
