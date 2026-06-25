import { Router } from 'express'
import fs from 'fs'
import * as photoService from '../services/photo.service.js'
import { asyncHandler, profileCodeParam } from '../middleware/index.js'

const router = Router()

router.put(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await photoService.uploadPhoto(req.profileCode, req.body.base64img)
    res.json(result)
  }),
)

router.get(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const filePath = await photoService.downloadPhoto(req.profileCode)
    res.setHeader('Content-Type', 'image/png')
    fs.createReadStream(filePath).pipe(res)
  }),
)

router.delete(
  '/:profileCode',
  profileCodeParam,
  asyncHandler(async (req, res) => {
    const result = await photoService.removePhoto(req.profileCode)
    res.json(result)
  }),
)

export default router
