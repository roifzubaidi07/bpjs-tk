import { Router } from 'express'
import * as employmentService from '../services/employment.service.js'
import { asyncHandler, profileCodeParam } from '../middleware/index.js'

const router = Router()

router.get(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await employmentService.getEmployments(req.profileCode)
    res.json(result)
  }),
)

router.post(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await employmentService.createEmployment(req.profileCode, req.body)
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
    const result = await employmentService.deleteEmployment(req.profileCode, id)
    res.json(result)
  }),
)

export default router
