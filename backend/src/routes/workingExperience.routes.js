import { Router } from 'express'
import * as profileService from '../services/profile.service.js'
import { asyncHandler, profileCodeParam } from '../middleware/index.js'

const router = Router()

router.get(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await profileService.getWorkingExperience(req.profileCode)
    res.json(result)
  }),
)

router.put(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await profileService.updateWorkingExperience(
      req.profileCode,
      req.body.workingExperience,
    )
    res.json(result)
  }),
)

export default router
