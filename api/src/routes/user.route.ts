import express from 'express'
import { test, deleteMe } from '../controllers/user.controller'
import { requireAuth } from '../middleware/auth'

const router = express.Router()

router.get('/test', test)
router.delete('/me' , requireAuth, deleteMe)
export default router
