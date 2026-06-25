import { Router } from 'express'
import * as profileService from '../services/profile.service.js'
import { asyncHandler, profileCodeParam } from '../middleware/index.js'

const router = Router()

router.get(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const profile = await profileService.getProfile(req.profileCode)
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' })
    }
    res.json(profile)
  }),
)

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const result = await profileService.createProfile(req.body)
    res.json(result)
  }),
)

router.put(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await profileService.updateProfile(req.profileCode, req.body)
    if (!result) {
      return res.status(404).json({ message: 'Profile not found' })
    }
    res.json(result)
  }),
)

export default router
